
document.addEventListener("DOMContentLoaded",()=>{
  const form=document.getElementById("loginForm");
  const send=document.getElementById("sendOtpBtn");
  const phone=document.getElementById("phone");
  const otp=document.getElementById("otp");
  const message=document.getElementById("otpMessage");
  let generated="";
  if(send) send.addEventListener("click",()=>{
    if(!/^[0-9]{10}$/.test(phone.value.trim())){message.textContent="Enter a valid 10-digit phone number first.";message.classList.add("error-text");phone.focus();return;}
    generated=String(Math.floor(100000+Math.random()*900000));
    message.textContent="Demo OTP: "+generated+" (real SMS delivery requires a backend service).";
    message.classList.remove("error-text");
  });
  if(form) form.addEventListener("submit",e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    if(!generated){message.textContent="Please request an OTP before logging in.";message.classList.add("error-text");return;}
    if(otp.value.trim()!==generated){message.textContent="Incorrect OTP. Please try again.";message.classList.add("error-text");return;}
    window.location.href="home.html";
  });
  const report=document.getElementById("reportForm");
  const reportMessage=document.getElementById("reportMessage");
  if(report)report.addEventListener("submit",e=>{
    e.preventDefault();
    if(!report.reportValidity())return;
    reportMessage.textContent="Your report has been submitted successfully! This is a demo; database storage requires a backend.";
    reportMessage.classList.remove("error-text");
    report.reset();
    const toast=document.createElement("div");
    toast.className="success-toast";
    toast.setAttribute("role","status");
    toast.setAttribute("aria-live","polite");
    toast.innerHTML="<span class=\"toast-check\">✓</span><span><strong>Submission Successful!</strong><small>Your report was submitted successfully.</small></span>";
    document.body.appendChild(toast);
    requestAnimationFrame(()=>toast.classList.add("show"));
    setTimeout(()=>{
      toast.classList.remove("show");
      setTimeout(()=>toast.remove(),350);
    },4000);
  });
});
