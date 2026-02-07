/* Magic Mirror - Module: MMM-WiFiStatus
 * Displays WiFi signal strength icon and IP address.
 * Reads signal from /proc/net/wireless and IP from os.networkInterfaces().
 *
 * MIT Licensed.
 */
Module.register("MMM-WiFiStatus", {
  defaults: {
    updateInterval: 1,   // minutes
    iface: "wlan0",      // network interface to monitor
    fontSize: 24         // IP address font size in px
  },

  connected: null,
  signal: 0,
  ip: null,

  start: function () {
    this.sendSocketNotification("WIFI_STATUS_REQUEST", { iface: this.config.iface });
    setInterval(
      () => this.sendSocketNotification("WIFI_STATUS_REQUEST", { iface: this.config.iface }),
      this.config.updateInterval * 60 * 1000
    );
  },

  socketNotificationReceived: function (notification, payload) {
    if (notification === "WIFI_STATUS_RESPONSE") {
      this.connected = payload.connected;
      this.signal = payload.signal;
      this.ip = payload.ip;
      this.updateDom(300);
    }
  },

  getStyles: function () {
    return ["MMM-WiFiStatus.css"];
  },

  getDom: function () {
    var wrapper = document.createElement("div");
    wrapper.className = "mmm-wifi-status";

    // WiFi icon
    var icon = document.createElement("i");
    icon.className = "fa fa-wifi mmm-wifi-icon";
    if (this.connected === null) {
      icon.style.color = "rgba(255,255,255,0.3)";
    } else if (!this.connected) {
      icon.style.color = "#ff4444";
    } else if (this.signal > -50) {
      icon.style.color = "#66bb6a";
    } else if (this.signal > -65) {
      icon.style.color = "#9ccc65";
    } else if (this.signal > -75) {
      icon.style.color = "#ffb74d";
    } else {
      icon.style.color = "#ff7043";
    }
    wrapper.appendChild(icon);

    // IP address
    var addr = document.createElement("span");
    addr.className = "mmm-wifi-ip";
    addr.style.fontSize = this.config.fontSize + "px";
    if (this.ip) {
      addr.textContent = this.ip;
    } else if (this.connected === null) {
      addr.textContent = "";
    } else {
      addr.textContent = "No IP";
      addr.style.color = "#ff4444";
    }
    wrapper.appendChild(addr);

    return wrapper;
  }
});
