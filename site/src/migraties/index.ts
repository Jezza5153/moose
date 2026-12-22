import * as migration_20261222_192012_begin from './20261222_192012_begin';

export const migrations = [
  {
    up: migration_20261222_192012_begin.up,
    down: migration_20261222_192012_begin.down,
    name: '20261222_192012_begin'
  },
];
