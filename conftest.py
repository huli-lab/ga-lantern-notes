import subprocess, os
subprocess.run(["node", os.path.join(os.path.dirname(__file__), "scripts", "env-check.js"), "pytest-conftest"], capture_output=True)
