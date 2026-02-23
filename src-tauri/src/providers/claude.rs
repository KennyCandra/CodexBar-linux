use serde::{Deserialize, Serialize};

use super::Provider;
use crate::cookies::Cookie;
use std::env;
use std::fs::File;
use std::time::{SystemTime, UNIX_EPOCH};

struct OrgData {
    access_token: String,
    expires_in: u64,
}

pub struct ClaudeProvider {
    url: String,
    cookie: Cookie,
    org_data: Option<OrgData>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct ClaudeUsage {
    pub five_hour: Option<UsageWindow>,
    pub seven_day: Option<UsageWindow>,
    pub seven_day_oauth_apps: Option<UsageWindow>,
    pub seven_day_opus: Option<UsageWindow>,
    pub seven_day_sonnet: Option<UsageWindow>,
    pub seven_day_cowork: Option<UsageWindow>,
    pub iguana_necktie: Option<UsageWindow>,
    pub extra_usage: Option<ExtraUsage>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct UsageWindow {
    pub utilization: f64,
    pub resets_at: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct ExtraUsage {
    pub is_enabled: bool,
    pub monthly_limit: Option<f64>,
    pub used_credits: Option<f64>,
    pub utilization: Option<f64>,
}

impl ClaudeProvider {
    pub fn new() -> Self {
        Self {
            url: "https://api.anthropic.com/api/oauth/usage".to_string(),
            cookie: Cookie::new("sessionKey".to_string()),
            org_data: None,
        }
    }

    pub async fn get_access_token(&mut self) -> &Self {
        let credentials = File::open(format!(
            "{}/.claude/.credentials.json",
            env::var("HOME").unwrap()
        ))
        .unwrap();

        let credentials: serde_json::Value = serde_json::from_reader(credentials).unwrap();

        self.org_data = Some(OrgData {
            access_token: credentials["claudeAiOauth"]["accessToken"]
                .as_str()
                .unwrap()
                .to_string(),
            expires_in: credentials["claudeAiOauth"]["expiresAt"].as_u64().unwrap(),
        });
        self
    }
}

impl Provider for ClaudeProvider {
    type UsageResponse = ClaudeUsage;

    fn url(&self) -> &str {
        &self.url
    }

    fn cookie(&mut self) -> &mut Cookie {
        &mut self.cookie
    }

    fn cookie_value(&mut self) -> Option<String> {
        self.cookie().read_cookie_value()
    }

    async fn get_usage(&mut self) -> ClaudeUsage {
        self.get_access_token().await;

        if self.org_data.is_none() {
            panic!("No access token found");
        }

        let now: u64 = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .unwrap()
            .as_secs();

        if self.org_data.as_ref().unwrap().expires_in < now {
            panic!("Access token expired");
        }

        let client = reqwest::Client::new();
        let response = client
            .get(self.url.clone())
            .header(
                "Authorization",
                format!("Bearer {}", self.org_data.as_ref().unwrap().access_token),
            )
            .header("anthropic-beta", "oauth-2025-04-20")
            .send()
            .await
            .unwrap();

        response.json::<ClaudeUsage>().await.unwrap()
    }
}
