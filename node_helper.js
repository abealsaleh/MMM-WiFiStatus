/* Magic Mirror - Module: MMM-WiFiStatus
 * Reads WiFi signal strength from /proc/net/wireless
 * and IP address from os.networkInterfaces().
 *
 * MIT Licensed.
 */
var NodeHelper = require("node_helper");
var fs = require("fs");
var os = require("os");

module.exports = NodeHelper.create({
  start: function () {
    console.log(this.name + " helper started ...");
  },

  socketNotificationReceived: function (notification, payload) {
    if (notification === "WIFI_STATUS_REQUEST") {
      var that = this;
      var iface = payload.iface || "wlan0";

      // Get IP address
      var ip = null;
      var interfaces = os.networkInterfaces();
      if (interfaces[iface]) {
        for (var i = 0; i < interfaces[iface].length; i++) {
          if (interfaces[iface][i].family === "IPv4") {
            ip = interfaces[iface][i].address;
            break;
          }
        }
      }

      // Get WiFi signal from /proc/net/wireless
      fs.readFile("/proc/net/wireless", "utf8", function (err, data) {
        if (err) {
          that.sendSocketNotification("WIFI_STATUS_RESPONSE", {
            connected: false,
            signal: 0,
            ip: ip
          });
          return;
        }
        var lines = data.trim().split("\n");
        for (var j = 2; j < lines.length; j++) {
          if (lines[j].indexOf(iface) !== -1) {
            var parts = lines[j].trim().split(/\s+/);
            var level = parseFloat(parts[3]); // dBm
            that.sendSocketNotification("WIFI_STATUS_RESPONSE", {
              connected: true,
              signal: level,
              ip: ip
            });
            return;
          }
        }
        that.sendSocketNotification("WIFI_STATUS_RESPONSE", {
          connected: false,
          signal: 0,
          ip: ip
        });
      });
    }
  }
});
