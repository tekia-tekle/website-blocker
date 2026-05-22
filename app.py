from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# =========================================
# CONFIG
# =========================================

WINDOWS_HOSTS = r"C:\Windows\System32\drivers\etc\hosts"
LINUX_HOSTS = "/etc/hosts"

REDIRECT_IP = "127.0.0.1"

HOSTS_PATH = WINDOWS_HOSTS if os.name == "nt" else LINUX_HOSTS

# =========================================
# HELPERS
# =========================================

def normalize_sites(websites):
    """
    Add www version automatically
    """
    formatted = []

    for site in websites:
        site = site.strip().lower()

        if not site:
            continue

        formatted.append(site)

        if not site.startswith("www."):
            formatted.append("www." + site)

    return list(set(formatted))


def read_hosts():
    with open(HOSTS_PATH, "r") as file:
        return file.readlines()


def write_hosts(lines):
    with open(HOSTS_PATH, "w") as file:
        file.writelines(lines)


# =========================================
# HOME
# =========================================

@app.route("/")
def home():
    return jsonify({
        "message": "Website Blocker Backend Running"
    })


# =========================================
# BLOCK WEBSITES
# =========================================

@app.route("/block", methods=["POST"])
def block():
    data = request.json

    websites = normalize_sites(
        data.get("websites", [])
    )

    if not websites:
        return jsonify({
            "success": False,
            "message": "No websites provided"
        })

    try:
        lines = read_hosts()

        existing_content = "".join(lines)

        with open(HOSTS_PATH, "a") as host_file:

            added = []

            for site in websites:

                entry = f"{REDIRECT_IP} {site}\n"

                if site not in existing_content:
                    host_file.write(entry)
                    added.append(site)

        return jsonify({
            "success": True,
            "message": f"{len(added)} website(s) blocked",
            "blocked": added
        })

    except PermissionError:
        return jsonify({
            "success": False,
            "message": "Run backend as Administrator"
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        })


# =========================================
# UNBLOCK WEBSITES
# =========================================

@app.route("/unblock", methods=["POST"])
def unblock():
    data = request.json

    websites = normalize_sites(
        data.get("websites", [])
    )

    try:
        lines = read_hosts()

        new_lines = []

        removed = []

        for line in lines:

            should_remove = False

            for site in websites:

                if line.strip().endswith(site):
                    should_remove = True
                    removed.append(site)
                    break

            if not should_remove:
                new_lines.append(line)

        write_hosts(new_lines)

        return jsonify({
            "success": True,
            "message": f"{len(set(removed))} website(s) unblocked",
            "unblocked": list(set(removed))
        })

    except PermissionError:
        return jsonify({
            "success": False,
            "message": "Run backend as Administrator"
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        })


# =========================================
# CHECK WEBSITE STATUS
# =========================================

@app.route("/check", methods=["POST"])
def check():

    data = request.json

    website = data.get("website", "").strip().lower()

    if not website:
        return jsonify({
            "success": False,
            "message": "Website required"
        })

    try:
        content = "".join(read_hosts())

        blocked = (
            website in content or
            f"www.{website}" in content
        )

        return jsonify({
            "success": True,
            "blocked": blocked,
            "message": (
                f"{website} is BLOCKED"
                if blocked
                else f"{website} is NOT blocked"
            )
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        })


# =========================================
# GET ALL BLOCKED SITES
# =========================================

@app.route("/blocked-sites", methods=["GET"])
def blocked_sites():

    try:
        lines = read_hosts()

        blocked = []

        for line in lines:

            if line.startswith(REDIRECT_IP):

                parts = line.strip().split()

                if len(parts) >= 2:
                    blocked.append(parts[1])

        return jsonify(sorted(list(set(blocked))))

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        })


# =========================================
# SYSTEM STATUS
# =========================================

@app.route("/status", methods=["GET"])
def status():

    return jsonify({
        "success": True,
        "time": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "os": os.name,
        "hosts_path": HOSTS_PATH
    })


# =========================================
# START SERVER
# =========================================

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )