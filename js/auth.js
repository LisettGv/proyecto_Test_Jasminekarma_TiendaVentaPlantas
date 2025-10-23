// Registro y Login muy básicos usando localStorage (solo para demo educativa)
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar arreglos si no existen
  if(!Array.isArray(getUsers())) setUsers([]);

  // LOGIN
  // Dentro de loginForm.addEventListener('submit', (e) => { ... })
const email = e.target.email.value.trim().toLowerCase();
const pass  = e.target.password.value.trim();

// Validación PURA (testable con Jasmine/Karma)
const check = (window.Plantas && typeof Plantas.validateLoginFields === 'function')
  ? Plantas.validateLoginFields({ email, password: pass })
  : { ok: true, errors: {} };

if (!check.ok) {
  alert(Object.values(check.errors).join('\n')); // muestra todos los errores
  return; // corta el flujo si hay errores
}


  // REGISTRO
  const regForm = document.getElementById('register-form');
  regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim().toLowerCase();
    const phone = e.target.phone.value.trim();
    const password = e.target.password.value.trim();

    if(!name || !email || !password){
      alert('Completa al menos nombre, correo y clave.');
      return;
    }
    const users = getUsers();
    if(users.some(u => u.email === email)){
      alert('Ese correo ya está registrado.');
      return;
    }
    users.push({ name, email, phone, password });
    setUsers(users);
    setCurrentUser({ name, email });
    alert('Registro exitoso. ¡Bienvenido/a, ' + name + '!');
    window.location.href = 'productos.html';
  });
});
