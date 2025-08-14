<?php
function sarg_plugin_admin_scripts(){
  wp_enqueue_script( "sarg_plugin_admin.js", SARG_PLUGIN_DIR_URL . "admin/js/admin.js", "", SARG_PLUGIN_VERSION, true );
}

add_action('admin_enqueue_scripts','sarg_plugin_admin_scripts');