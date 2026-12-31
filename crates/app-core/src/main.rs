// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod command;

fn main() {
    let builder = tauri::Builder::default()
        // Initialize Tauri plugins
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_os::init())
        .plugin(tauri_plugin_log::Builder::new().build());

    // Lets the `tauri` MCP server drive the app. It can run any script and command,
    // so keep it out of release builds and reachable from this machine only.
    #[cfg(debug_assertions)]
    let builder = builder.plugin(
        tauri_plugin_mcp_bridge::Builder::new()
            .bind_address("127.0.0.1")
            .build(),
    );

    builder
        // Register command handlers
        .invoke_handler(tauri::generate_handler![
            command::echo_message,
            command::get_app_version,
            command::process_data
        ])
        .setup(|app| {
            // Initialize logging system with app handle
            c60_tauri_app_lib::init_logging(app.handle().clone());
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
