// wromo-guard.js (Final Code for NPM / CDN) by Wromo Security Team (https://wromo.com)
(function() {
    // 1. We read the settings from the script tag
    const currentScript = document.currentScript;
    if (!currentScript) return; // Safety measure

    const loginUrl = currentScript.getAttribute('data-login-url') || '/login';
    const timeoutMs = parseInt(currentScript.getAttribute('data-timeout')) || 8000;

    // 2. Logout function (kicks out the user and cleans everything)
    function triggerLogout(motiv) {
        console.warn(`⚠️ [Security Guard] Invalid session! Reason: ${motiv}`);
        localStorage.clear();
        sessionStorage.clear(); // We also clean the session, for safety
        window.location.replace(loginUrl);
    }

    // 3. We start the relentless timer (Dead Man's Switch)
    const guardTimer = setTimeout(() => {
        triggerLogout("The application did not confirm data loading within " + (timeoutMs/1000) + " seconds.");
    }, timeoutMs);

    // 4. We create the global interface that your code from the site will call
    window.SecurityGuard = {
        dateIncarcateCuSucces: function() {
            clearTimeout(guardTimer);
            console.log("✅ [Security Guard] The guard was disarmed!");
        }
    };
})();
