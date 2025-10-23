/**
 * validators.js
 * ---------------
 * Funciones PURAS para validar campos. No dependen del DOM (testeables con Jasmine/Karma).
 * Se exportan en un namespace global "Plantas" para usarlas en la web y en tests.
 */
(function (global) {
  "use strict";

  // Utilidad: toString + trim, tolerante a null/undefined
  function _trim(s) { return (s ?? "").toString().trim(); }

  /**
   * Valida que email y password NO estén vacíos.
   * @param {{email:string, password:string}} data
   * @returns {{ok:boolean, errors:Record<string,string>}}
   */
  function validateLoginFields(data) {
    const errors = {};
    const email = _trim(data?.email);
    const password = _trim(data?.password);

    if (!email)    errors.email    = "El correo no puede estar vacío.";
    if (!password) errors.password = "La clave no puede estar vacía.";

    return { ok: Object.keys(errors).length === 0, errors };
  }

  // Exponer en window.Plantas para que lo vea el sitio y las pruebas
  global.Plantas = global.Plantas || {};
  global.Plantas.validateLoginFields = validateLoginFields;

})(typeof window !== "undefined" ? window : globalThis);
