mod cookies;
mod providers;
use crate::providers::Provider;

// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#[tauri::command]
fn greet(name: &str) -> String {
    format!(
        "Hello,! This is something we have tell you mr {} , FUCK MICROSOFT",
        name
    )
}

#[tauri::command]
async fn get_usage(provider: String) -> Result<serde_json::Value, String> {
    match provider.as_str() {
        "cursor" => {
            let mut cursor = providers::cursor::CursorProvider::new();
            let usage = cursor.get_usage().await;
            serde_json::to_value(usage).map_err(|e| e.to_string())
        }
        "claude" => {
            let mut claude = providers::claude::ClaudeProvider::new();
            let usage = claude.get_usage().await;
            serde_json::to_value(usage).map_err(|e| e.to_string())
        }
        "codex" => {
            let usage = providers::codex::Codex::get_codex_usage()
                .await
                .map_err(|e| e.to_string())?;
            serde_json::to_value(usage).map_err(|e| e.to_string())
        }
        _ => Err("Invalid provider".to_string()),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet, get_usage,])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
