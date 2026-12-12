(function () {
  const config = {
    environment: "[[PADDLE_ENV]]",
    token: "[[PADDLE_CLIENT_TOKEN_SANDBOX]]",
    priceIds: {
      ultra: "[[PRICE_ID_ULTRA]]",
      ultra_plus: "[[PRICE_ID_ULTRA_PLUS]]",
      mini_camera: "[[PRICE_ID_MINI_CAMERA]]",
      mini_director: "[[PRICE_ID_MINI_DIRECTOR]]"
    },
    successUrl: "https://livcast.afrisoft.online/thank-you"
  };
  let pendingCheckout = null;

  if (!window.Paddle) return;

  if (config.environment === "sandbox") {
    Paddle.Environment.set("sandbox");
  }

  Paddle.Initialize({
    token: config.token,
    eventCallback: function (event) {
      if (event.name === "checkout.completed") {
        const email = pendingCheckout && pendingCheckout.email;
        const status = pendingCheckout && pendingCheckout.status;
        if (status) status.textContent = "Payment received. Activating...";
        if (!email) return;
        let attempts = 0;
        const timer = window.setInterval(async function () {
          attempts += 1;
          try {
            const response = await fetch("/api/activation-status?email=" + encodeURIComponent(email));
            if (response.ok) {
              const result = await response.json();
              if (result.plan && result.plan !== "basic") {
                window.clearInterval(timer);
                if (status) status.textContent = "Activated. Open LivCast and sign in with " + email + ".";
              }
            }
          } catch (_) {}
          if (attempts >= 30) {
            window.clearInterval(timer);
            if (status) status.textContent = "Payment received. Activation may take a minute. Check your email for the receipt.";
          }
        }, 1000);
      }
    }
  });

  window.buyPlan = function (priceId, planName) {
    const miniPlan = planName === "mini_camera" || planName === "mini_director";
    const emailSelector = planName === "ultra_plus" ? "#buyer-email-plus"
      : planName === "mini_camera" ? "#mini-camera-email"
      : planName === "mini_director" ? "#mini-director-email"
      : "#buyer-email";
    const emailInput = document.querySelector(emailSelector);
    const email = emailInput ? emailInput.value.trim() : "";
    if (!email) {
      emailInput && emailInput.focus();
      alert("Please enter your email first.");
      return;
    }
    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }
    const selectedPriceId = config.priceIds[planName] || priceId;
    pendingCheckout = {
      email,
      status: emailInput.closest(miniPlan ? ".mini-plan-card" : ".plan-card")
        .querySelector(miniPlan ? ".mini-checkout-status" : ".checkout-status")
    };
    Paddle.Checkout.open({
      items: [{ priceId: selectedPriceId, quantity: 1 }],
      customer: { email: email },
      customData: { plan: planName, email: email },
      settings: {
        displayMode: "overlay",
        theme: "dark",
        successUrl: config.successUrl
      }
    });
  };
})();
