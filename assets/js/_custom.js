document.addEventListener("DOMContentLoaded", () => {
  if (window.terminalSimLoaded) return;
  window.terminalSimLoaded = true;

  const terminal = document.getElementById("terminal-output");
  const startBtn = document.getElementById("start-terminal");
  const audio = document.getElementById("boot-sound");

  function runTerminal() {
    terminal.innerHTML = "";
    if (audio) audio.play();

    const now = new Date();
    const motdDate = now.toLocaleString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "short"
    });

    const sysLoad = (Math.random() * 1.5).toFixed(2);
    const processes = Math.floor(Math.random() * 200) + 100;
    const memUsage = Math.floor(Math.random() * 60) + 20;
    const diskUsage = (Math.random() * 50).toFixed(1);

    const lines = [
      "Welcome to Ubuntu 26.10 LTS (GNU/Linux 7.3.0-9-generic x86_64)",
      "",
      "* Documentation:  https://help.ubuntu.com",
      "* Management:     https://landscape.canonical.com",
      "* Support:        https://ubuntu.com/support",
      "",
      `System information as of ${motdDate}`,
      "",
      `System load: ${sysLoad}   Processes: ${processes}   Users logged in: 1`,
      `Usage of /:  ${diskUsage}% of 1024.0GB   Memory usage: ${memUsage}%   Swap usage: 0%`,
      "",
      "admin@penguin:~$ gh repo clone microbitcoder652/minimal-mistakes",
      "Cloning into 'minimal-mistakes'...",
      "remote: Enumerating objects: 414, done.",
      "remote: Counting objects: 100% (414/414), done.",
      "remote: Compressing objects: 100% (362/362), done.",
      "remote: Total 414 (delta 95), reused 265 (delta 25), pack-reused 0 (from 0)",
      "Receiving objects: 100% (414/414), 1.35 MiB | 8.09 MiB/s, done.",
      "Resolving deltas: 100% (95/95), done.",
      "admin@penguin:~$ cd minimal-mistakes",
      "admin@penguin:~/minimal-mistakes$ bundle install",
      "Fetching gem metadata from https://rubygems.org/...........",
      "Resolving dependencies...",
      "Fetching base64 0.3.0",
      "Fetching timeout 0.6.1",
      "Fetching csv 3.3.7",
      "Fetching net-protocol 0.4.0",
      "Fetching uri 1.1.2",
      "Fetching net-http 0.10.0",
      "Fetching faraday-net_http 3.5.0",
      "Fetching bigdecimal 4.1.3",
      "Fetching json 2.21.2",
      "Fetching logger 1.7.0",
      "Fetching faraday 2.15.1",
      "Installing faraday-net_http 3.5.0",
      "Installing base64 0.3.0",
      "Installing net-protocol 0.4.0",
      "Installing timeout 0.6.1",
      "Fetching jekyll-feed 0.18.0",
      "Fetching sawyer 0.9.3",
      "Installing uri 1.1.2",
      "Fetching octokit 4.25.1",
      "Installing logger 1.7.0",
      "Fetching jekyll-gist 1.5.0",
      "Installing csv 3.3.7",
      "Fetching jekyll-include-cache 0.3.2",
      "Fetching jekyll-paginate 1.1.0",
      "Fetching jekyll-sitemap 1.4.0",
      "Installing sawyer 0.9.3",
      "Installing jekyll-feed 0.18.0",
      "Installing net-http 0.10.0",
      "Installing faraday 2.15.1",
      "Installing jekyll-gist 1.5.0",
      "Installing bigdecimal 4.1.3 with native extensions",
      "Installing json 2.21.2 with native extensions",
      "Installing jekyll-include-cache 0.3.2",
      "Installing jekyll-paginate 1.1.0",
      "Installing octokit 4.25.1",
      "Installing jekyll-sitemap 1.4.0",
      "Bundle complete! 8 Gemfile dependencies, 48 gems now installed.",
      "Use `bundle info [gemname]` to see where a bundled gem is installed.",
      "admin@penguin:~/minimal-mistakes$ bundle exec jekyll serve",
      "Configuration file: /home/penguin/minimal-mistakes/_config.yml",
      "To use retry middleware with Faraday v2.0+, install `faraday-retry` gem",
      "            Source: /home/penguin/minimal-mistakes",
      "       Destination: /home/penguin/minimal-mistakes/_site",
      " Incremental build: disabled. Enable with --incremental",
      "      Generating...",
      "       Jekyll Feed: Generating feed for posts",
      "                    done in 0.501 seconds.",
      " Auto-regeneration: enabled for '/home/penguin/minimal-mistakes'",
      "    Server address: http://127.0.0.1:4000",
      "  Server running... press ctrl-c to stop."
    ];

    let lineIndex = 0;
    let charIndex = 0;

    function typeNextChar() {
      if (lineIndex >= lines.length) {
        const prompt = document.createElement("div");
        prompt.innerHTML = '<span class="blinker">▍</span>';
        terminal.appendChild(prompt);
        return;
      }

      const currentLine = lines[lineIndex];
      let lineEl = terminal.querySelector(`[data-line="${lineIndex}"]`);
      if (!lineEl) {
        lineEl = document.createElement("div");
        lineEl.dataset.line = lineIndex;
        lineEl.textContent = "";
        terminal.appendChild(lineEl);
      }

      if (charIndex < currentLine.length) {
        lineEl.textContent += currentLine.charAt(charIndex);
        charIndex++;
        setTimeout(typeNextChar, 45);
      } else {
        charIndex = 0;
        lineIndex++;
        setTimeout(typeNextChar, 300);
      }
    }

    typeNextChar();

    if (startBtn) {
      startBtn.style.transition = "opacity 0.5s ease";
      startBtn.style.opacity = "0";
      setTimeout(() => (startBtn.style.display = "none"), 500);
    }
  }

  if (startBtn) {
    startBtn.addEventListener("click", runTerminal, { once: true });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  if (window.terminalSimLoaded) return;
  window.terminalSimLoaded = true;

  const terminal = document.getElementById("terminal-output");
  const startBtn = document.getElementById("start-terminal");
  const audio = document.getElementById("boot-sound");

  function runTerminal() {
    terminal.innerHTML = "";
    if (audio) audio.play();

    const now = new Date();
    const motdDate = now.toLocaleString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "short"
    });

    const sysLoad = (Math.random() * 1.5).toFixed(2);
    const processes = Math.floor(Math.random() * 200) + 100;
    const memUsage = Math.floor(Math.random() * 60) + 20;
    const diskUsage = (Math.random() * 50).toFixed(1);

    const lines = [
      "Welcome to Ubuntu 26.10 LTS (GNU/Linux 7.3.0-9-generic x86_64)",
      "",
      "* Documentation:  https://help.ubuntu.com",
      "* Management:     https://landscape.canonical.com",
      "* Support:        https://ubuntu.com/support",
      "",
      `System information as of ${motdDate}`,
      "",
      `System load: ${sysLoad}   Processes: ${processes}   Users logged in: 1`,
      `Usage of /:  ${diskUsage}% of 1024.0GB   Memory usage: ${memUsage}%   Swap usage: 0%`,
      "",
      "admin@penguin:~$ gh repo clone microbitcoder652/minimal-mistakes",
      "Cloning into 'minimal-mistakes'...",
      "remote: Enumerating objects: 414, done.",
      "remote: Counting objects: 100% (414/414), done.",
      "remote: Compressing objects: 100% (362/362), done.",
      "remote: Total 414 (delta 95), reused 265 (delta 25), pack-reused 0 (from 0)",
      "Receiving objects: 100% (414/414), 1.35 MiB | 8.09 MiB/s, done.",
      "Resolving deltas: 100% (95/95), done.",
      "admin@penguin:~$ cd minimal-mistakes",
      "admin@penguin:~/minimal-mistakes$ bundle install",
      "Fetching gem metadata from https://rubygems.org/...........",
      "Resolving dependencies...",
      "Fetching base64 0.3.0",
      "Fetching timeout 0.6.1",
      "Fetching csv 3.3.7",
      "Fetching net-protocol 0.4.0",
      "Fetching uri 1.1.2",
      "Fetching net-http 0.10.0",
      "Fetching faraday-net_http 3.5.0",
      "Fetching bigdecimal 4.1.3",
      "Fetching json 2.21.2",
      "Fetching logger 1.7.0",
      "Fetching faraday 2.15.1",
      "Installing faraday-net_http 3.5.0",
      "Installing base64 0.3.0",
      "Installing net-protocol 0.4.0",
      "Installing timeout 0.6.1",
      "Fetching jekyll-feed 0.18.0",
      "Fetching sawyer 0.9.3",
      "Installing uri 1.1.2",
      "Fetching octokit 4.25.1",
      "Installing logger 1.7.0",
      "Fetching jekyll-gist 1.5.0",
      "Installing csv 3.3.7",
      "Fetching jekyll-include-cache 0.3.2",
      "Fetching jekyll-paginate 1.1.0",
      "Fetching jekyll-sitemap 1.4.0",
      "Installing sawyer 0.9.3",
      "Installing jekyll-feed 0.18.0",
      "Installing net-http 0.10.0",
      "Installing faraday 2.15.1",
      "Installing jekyll-gist 1.5.0",
      "Installing bigdecimal 4.1.3 with native extensions",
      "Installing json 2.21.2 with native extensions",
      "Installing jekyll-include-cache 0.3.2",
      "Installing jekyll-paginate 1.1.0",
      "Installing octokit 4.25.1",
      "Installing jekyll-sitemap 1.4.0",
      "Bundle complete! 8 Gemfile dependencies, 48 gems now installed.",
      "Use `bundle info [gemname]` to see where a bundled gem is installed.",
      "admin@penguin:~/minimal-mistakes$ bundle exec jekyll serve",
      "Configuration file: /home/penguin/minimal-mistakes/_config.yml",
      "To use retry middleware with Faraday v2.0+, install `faraday-retry` gem",
      "            Source: /home/penguin/minimal-mistakes",
      "       Destination: /home/penguin/minimal-mistakes/_site",
      " Incremental build: disabled. Enable with --incremental",
      "      Generating...",
      "       Jekyll Feed: Generating feed for posts",
      "                    done in 0.501 seconds.",
      " Auto-regeneration: enabled for '/home/penguin/minimal-mistakes'",
      "    Server address: http://127.0.0.1:4000",
      "  Server running... press ctrl-c to stop."
    ];

    let lineIndex = 0;
    let charIndex = 0;

    function typeNextChar() {
      if (lineIndex >= lines.length) {
        const prompt = document.createElement("div");
        prompt.innerHTML = '<span class="blinker">▍</span>';
        terminal.appendChild(prompt);
        return;
      }

      const currentLine = lines[lineIndex];
      let lineEl = terminal.querySelector(`[data-line="${lineIndex}"]`);
      if (!lineEl) {
        lineEl = document.createElement("div");
        lineEl.dataset.line = lineIndex;
        lineEl.textContent = "";
        terminal.appendChild(lineEl);
      }

      if (charIndex < currentLine.length) {
        lineEl.textContent += currentLine.charAt(charIndex);
        charIndex++;
        setTimeout(typeNextChar, 45);
      } else {
        charIndex = 0;
        lineIndex++;
        setTimeout(typeNextChar, 300);
      }
    }

    typeNextChar();

    if (startBtn) {
      startBtn.style.transition = "opacity 0.5s ease";
      startBtn.style.opacity = "0";
      setTimeout(() => (startBtn.style.display = "none"), 500);
    }
  }

  if (startBtn) {
    startBtn.addEventListener("click", runTerminal, { once: true });
  }
});
