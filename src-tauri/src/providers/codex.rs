use serde::{Deserialize, Serialize};
use std::io;
use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
use tokio::process::Command;

pub struct Codex {}

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CodexUsage {
    pub rate_limits: CodexRateLimit,
}

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CodexRateLimit {
    pub credits: Option<serde_json::Value>,
    pub limit_id: String,
    pub limit_name: Option<String>,
    pub plan_type: String,
    pub primary: Option<CodexPrimaryLimit>,
    pub secondary: Option<serde_json::Value>,
}

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CodexPrimaryLimit {
    pub resets_at: u64,
    pub used_percent: f64,
    pub window_duration_mins: u64,
}

impl Codex {
    pub async fn get_codex_usage() -> Result<CodexUsage, io::Error> {
        let mut child = Command::new("codex")
            .args(["-s", "read-only", "-a", "untrusted", "app-server"])
            .stdin(std::process::Stdio::piped())
            .stdout(std::process::Stdio::piped())
            .spawn()?;

        let mut stdin = child.stdin.take().unwrap();
        let stdout = child.stdout.take().unwrap();
        let mut reader = BufReader::new(stdout).lines();
        let mut json = serde_json::Value::Null;

        stdin.write_all(b"{\"id\":1,\"method\":\"initialize\",\"params\":{\"clientInfo\":{\"name\":\"codexbar\",\"version\":\"1.0\"}}}\n").await?;

        while let Some(line) = reader.next_line().await? {
            json = serde_json::from_str(&line)?;
            if json.get("id") == Some(&serde_json::json!(1)) {
                break;
            }
        }

        stdin
            .write_all(b"{\"method\":\"initialized\",\"params\":{}}\n")
            .await?;

        stdin
            .write_all(b"{\"id\":2,\"method\":\"account/rateLimits/read\",\"params\":{}}\n")
            .await?;

        while let Some(line) = reader.next_line().await? {
            json = serde_json::from_str(&line)?;
            if json.get("id") == Some(&serde_json::json!(2)) {
                break;
            }
        }

        child.kill().await?;

        let result: CodexUsage = serde_json::from_value(json["result"].clone())
            .map_err(|e| io::Error::new(io::ErrorKind::InvalidData, e))?;

        Ok(result)
    }
}
