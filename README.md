# MMM-WiFiStatus

A [MagicMirror](https://magicmirror.builders/) module that displays WiFi signal strength as a color-coded icon alongside the device's IP address.

## Screenshot

WiFi icon changes color based on signal strength, with the IPv4 address displayed next to it.

## Installation

```bash
cd ~/MagicMirror/modules
git clone https://github.com/abealsaleh/MMM-WiFiStatus.git
```

No `npm install` needed — the module uses only Node.js built-in modules.

## Configuration

Add to your `config/config.js`:

```javascript
{
    module: "MMM-WiFiStatus",
    position: "bottom_left",
    config: {
        updateInterval: 1,  // check every N minutes (default: 1)
        iface: "wlan0",     // network interface (default: "wlan0")
        fontSize: 24        // IP address font size in px (default: 24)
    }
}
```

## How It Works

- **Signal strength**: Read from `/proc/net/wireless` (Linux only)
- **IP address**: Read from Node.js `os.networkInterfaces()`

### Signal Colors

| Color | Signal (dBm) | Quality |
|-------|-------------|---------|
| Green (#66bb6a) | > -50 | Excellent |
| Light green (#9ccc65) | -50 to -65 | Good |
| Orange (#ffb74d) | -65 to -75 | Fair |
| Red-orange (#ff7043) | < -75 | Weak |
| Red (#ff4444) | — | Disconnected |

## License

MIT
