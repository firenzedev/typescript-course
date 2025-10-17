import type { Entity } from "./models.js";

// Configurazione base per ogni entità
type BaseConfig = {
  enabled: boolean;
  timeout: number;
  retryAttempts: number;
};

// Mapped Type: crea configurazioni specifiche per ogni entità
type EntityConfigs = {
  [K in Entity as `${K}Config`]: BaseConfig & {
    entityType: K;
  };
};

// Mapped Type per creare getters
type ConfigGetters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

// Mapped Type per creare setters  
type ConfigSetters<T> = {
  [K in keyof T as `set${Capitalize<string & K>}`]: (value: T[K]) => void;
};

// Combinazione di getters e setters
type ConfigManager<T> = ConfigGetters<T> & ConfigSetters<T> & {
  reset: () => void;
};

// Classe per gestire le configurazioni
class RestaurantConfigSystem {
  private configs: Partial<EntityConfigs> = {};

  // Metodo per ottenere una configurazione specifica
  getConfig<K extends keyof EntityConfigs>(configName: K): EntityConfigs[K] | undefined {
    return this.configs[configName];
  }

  // Metodo per impostare una configurazione
  setConfig<K extends keyof EntityConfigs>(configName: K, config: EntityConfigs[K]): void {
    this.configs[configName] = config;
  }

  // Mapped Type per rendere tutte le proprietà opzionali (per aggiornamenti parziali)
  updateConfig<K extends keyof EntityConfigs>(
    configName: K, 
    updates: Partial<EntityConfigs[K]>
  ): void {
    const current = this.configs[configName];
    if (current) {
      this.configs[configName] = { ...current, ...updates };
    }
  }
}

// Uso pratico:
const configSystem = new RestaurantConfigSystem();


// Impostazione configurazioni type-safe
configSystem.setConfig('orderConfig', {
  enabled: true,
  timeout: 5000,
  retryAttempts: 3,
  entityType: 'order'
}); // ✅ Corretto

configSystem.setConfig('menuConfig', {
  enabled: true,
  timeout: 2000,
  retryAttempts: 1,
  entityType: 'menu'
}); // ✅ Corretto

// Aggiornamento parziale
configSystem.updateConfig('orderConfig', {
  timeout: 10000
}); // ✅ Aggiorna solo il timeout

// Errore se provo configurazioni sbagliate:
// configSystem.setConfig('orderConfig', {
//   enabled: true,
//   timeout: 5000,
//   retryAttempts: 3,
//   entityType: 'menu' //  Errore! entityType deve essere 'order'
// });


// Mapped Type per creare validatori
type ConfigValidators<T> = {
  [K in keyof T as `validate${Capitalize<string & K>}`]: (value: T[K]) => boolean;
};

// Mapped Type per rendere alcune proprietà readonly
type ReadonlyEntityConfigs = {
  [K in keyof EntityConfigs]: {
    readonly [P in keyof EntityConfigs[K]]: EntityConfigs[K][P];
  };
};

// Mapped Type condizionale: solo le proprietà numeriche diventano string
type StringifiedConfig<T> = {
  [K in keyof T]: T[K] extends number ? string : T[K];
};

type StringOrderConfig = StringifiedConfig<EntityConfigs['orderConfig']>;
// Risultato: { enabled: boolean; timeout: string; retryAttempts: string; entityType: "order" }