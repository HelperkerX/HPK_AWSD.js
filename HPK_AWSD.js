/*:
 * @target MZ
 * @plugindesc [v1.0] Movimiento con AWSD
 * @author Helperker_X
 * @url https://x.com/Helperker_X
 * 
 */

(() => {
  // Teclas WASD
  const KEY_W = 87;
  const KEY_A = 65;
  const KEY_S = 83;
  const KEY_D = 68;

  // Guardar funciones de input originales
  const _Input_onKeyDown = Input._onKeyDown;
  const _Input_onKeyUp = Input._onKeyUp;

  // Sobrescribir métodos de Input para capturar WASD
  Input._onKeyDown = function (event) {
    const keyCode = event.keyCode;

    // Si es WASD, lo agregamos como "dir"
    if (keyCode === KEY_W) this._currentState['up'] = true;
    else if (keyCode === KEY_S) this._currentState['down'] = true;
    else if (keyCode === KEY_A) this._currentState['left'] = true;
    else if (keyCode === KEY_D) this._currentState['right'] = true;

    _Input_onKeyDown.call(this, event);
  };

  Input._onKeyUp = function (event) {
    const keyCode = event.keyCode;

    if (keyCode === KEY_W) this._currentState['up'] = false;
    else if (keyCode === KEY_S) this._currentState['down'] = false;
    else if (keyCode === KEY_A) this._currentState['left'] = false;
    else if (keyCode === KEY_D) this._currentState['right'] = false;

    _Input_onKeyUp.call(this, event);
  };

  // Override de movimiento del jugador
  const _Game_Player_executeMove = Game_Player.prototype.executeMove;
  Game_Player.prototype.executeMove = function (direction) {
    _Game_Player_executeMove.call(this, direction);
  };

})();
