use rusqlite::Connection;
use std::env;
use std::path::PathBuf;

pub struct Cookie {
    pub name: String,
    path: PathBuf,
    value: Option<String>,
}

impl Cookie {
    pub fn new(name: String) -> Self {
        let path = format!(
            "{}/.mozilla/firefox/{profile}/cookies.sqlite",
            env::var("HOME").unwrap(),
            profile = Self::get_profile()
        );
        Self {
            name,
            path: PathBuf::from(path),
            value: None,
        }
    }

    fn get_profile() -> String {
        let path = format!("{}/.mozilla/firefox/", env::var("HOME").unwrap());
        let mut profiles = std::fs::read_dir(path).unwrap();
        let profile = profiles.next().unwrap().unwrap();
        profile.file_name().to_str().unwrap().to_string()
    }

    pub fn read_cookie_value(&mut self) -> Option<String> {
        let connection = Connection::open(&self.path).ok()?;
        let mut statement = connection
            .prepare("SELECT value FROM moz_cookies WHERE name = ?")
            .unwrap();

        let cookie_value: String = statement.query_row(&[&self.name], |row| row.get(0)).ok()?;
        self.value = Some(cookie_value.clone());
        Some(cookie_value)
    }
}
