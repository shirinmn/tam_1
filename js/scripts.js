 const loginTab = document.getElementById('login-tab');
  const registerTab = document.getElementById('register-tab');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  loginTab.addEventListener('click', () => {
    loginTab.classList.add('active');
    registerTab.classList.remove('active');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
  });

  registerTab.addEventListener('click', () => {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
  });

  // جلوگیری از ریفرش برای تست
  document.querySelectorAll('form').forEach(f=>{
        f.addEventListener('submit', e=>{
            e.preventDefault();
            alert('اطلاعات ارسال شد (اینجا باید به سرور وصل شود)');
    });
  });
  

