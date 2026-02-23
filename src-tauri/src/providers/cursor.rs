use reqwest::Client;
use serde::{Deserialize, Serialize};

use super::Provider;
use crate::cookies::Cookie;

pub struct CursorProvider {
    url: String,
    cookie: Cookie,
}

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CursorUsage {
    pub billing_cycle_start: String,
    pub billing_cycle_end: String,
    pub membership_type: String,
    pub limit_type: String,
    pub is_unlimited: bool,
    pub auto_model_selected_display_message: String,
    pub named_model_selected_display_message: String,
    pub individual_usage: IndividualUsage,
}

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct IndividualUsage {
    pub plan: PlanUsage,
    pub on_demand: OnDemandUsage,
}

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PlanUsage {
    pub enabled: bool,
    pub used: u64,
    pub limit: u64,
    pub remaining: u64,
    pub breakdown: Breakdown,
    pub auto_percent_used: f64,
    pub api_percent_used: f64,
    pub total_percent_used: f64,
}

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Breakdown {
    pub included: u64,
    pub bonus: u64,
    pub total: u64,
}

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct OnDemandUsage {
    pub enabled: bool,
    pub used: u64,
    pub limit: u64,
    pub remaining: u64,
}

impl CursorProvider {
    pub fn new() -> Self {
        Self {
            url: "https://cursor.com/api/usage-summary".to_string(),
            cookie: Cookie::new("WorkosCursorSessionToken".to_string()),
        }
    }
}

impl Provider for CursorProvider {
    type UsageResponse = CursorUsage;

    fn url(&self) -> &str {
        &self.url
    }

    fn cookie(&mut self) -> &mut Cookie {
        &mut self.cookie
    }

    fn cookie_value(&mut self) -> Option<String> {
        self.cookie().read_cookie_value()
    }

    async fn get_usage(&mut self) -> CursorUsage {
        let cookie_name = self.cookie().name.clone();
        let cookie_value = self.cookie_value().unwrap();
        let client = Client::new();
        let response = client
            .get(self.url())
            .header("Cookie", format!("{}={}", cookie_name, cookie_value))
            .send()
            .await
            .unwrap();

        response.json::<CursorUsage>().await.unwrap()
    }
}
