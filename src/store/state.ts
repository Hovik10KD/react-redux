/**
 * Корневое состояние приложения — должно совпадать с ключами в `combineReducers`.
 * Поля типизируются через `import("./...")`, чтобы не было циклических зависимостей.
 */
export type AppState = {
  counters: import("./counters").CountersState;
  users: import("./users").UsersState;
};
