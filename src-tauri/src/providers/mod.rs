pub mod claude;
pub mod codex;
pub mod cursor;

use crate::cookies::Cookie;

pub trait Provider {
    type UsageResponse: serde::Serialize;

    fn url(&self) -> &str;
    fn cookie(&mut self) -> &mut Cookie;
    fn cookie_value(&mut self) -> Option<String>;
    async fn get_usage(&mut self) -> Self::UsageResponse;
}
