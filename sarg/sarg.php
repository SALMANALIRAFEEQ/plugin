<?php
/*

Plugin Name: SARG
Description: This plugin does nothing
Version: 1.0.0

*/

if(!defined("ABSPATH")){
    exit;
}
if(!defined("SARG_PLUGIN_VERSION")){
    define("SARG_PLUGIN_VERSION","1.0.0");
}
if(!defined("SARG_PLUGIN_DIR_PATH")){
    define("SARG_PLUGIN_DIR_PATH",plugin_dir_path(__FILE__));
}
if(!defined("SARG_PLUGIN_DIR_URL")){
    define("SARG_PLUGIN_DIR_URL",plugin_dir_url( __FILE__ ));
}

require_once SARG_PLUGIN_DIR_PATH . "inc/scripts.php";