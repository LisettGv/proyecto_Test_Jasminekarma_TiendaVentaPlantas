/**
 * tests/login.spec.js
 * Pruebas unitarias para validateLoginFields().
 */
describe('validateLoginFields', function () {

  it('falla cuando email y clave están vacíos', function () {
    const res = Plantas.validateLoginFields({ email: '', password: '' });
    expect(res.ok).toBeFalse();
    expect(res.errors.email).toBeDefined();
    expect(res.errors.password).toBeDefined();
  });

  it('falla con espacios en blanco', function () {
    const res = Plantas.validateLoginFields({ email: '   ', password: '   ' });
    expect(res.ok).toBeFalse();
  });

  it('pasa con valores no vacíos', function () {
    const res = Plantas.validateLoginFields({ email: 'user@correo.com', password: '1234' });
    expect(res.ok).toBeTrue();
    expect(Object.keys(res.errors).length).toBe(0);
  });

  it('falla si falta alguna propiedad', function () {
    expect(Plantas.validateLoginFields({ email: 'user@correo.com' }).ok).toBeFalse();
    expect(Plantas.validateLoginFields({ password: '1234' }).ok).toBeFalse();
  });
});
