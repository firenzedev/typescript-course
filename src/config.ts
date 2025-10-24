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

// Classe per gestire le configurazioni con validazione
export class RestaurantConfigSystem {
  private configs: Partial<EntityConfigs> = {};

  // Metodo per validare una configurazione
  private validateConfig<K extends keyof EntityConfigs>(
    configName: K, 
    config: EntityConfigs[K]
  ): boolean {
    const entityType = config.entityType;
    
    // Validazione base comune
    if (typeof config.enabled !== 'boolean') return false;
    if (typeof config.timeout !== 'number' || config.timeout <= 0 || config.timeout > 60000) return false;
    if (typeof config.retryAttempts !== 'number' || !Number.isInteger(config.retryAttempts) || 
        config.retryAttempts < 0 || config.retryAttempts > 10) return false;
    
    // Validazione specifica per entityType
    switch (entityType) {
      case 'order':
        return configName === 'orderConfig';
      case 'menu':
        return configName === 'menuConfig';
      case 'table':
        return configName === 'tableConfig';
      case 'payment':
        return configName === 'paymentConfig';
      default:
        return false;
    }
  }

  // Metodo per ottenere una configurazione specifica
  getConfig<K extends keyof EntityConfigs>(configName: K): EntityConfigs[K] | undefined {
    return this.configs[configName];
  }

  // Metodo per impostare una configurazione con validazione
  setConfig<K extends keyof EntityConfigs>(configName: K, config: EntityConfigs[K]): void {
    if (!this.validateConfig(configName, config)) {
      throw new Error(`Invalid configuration for ${configName}`);
    }
    this.configs[configName] = config;
  }

  // Mapped Type per rendere tutte le proprietà opzionali (per aggiornamenti parziali)
  updateConfig<K extends keyof EntityConfigs>(
    configName: K, 
    updates: Partial<EntityConfigs[K]>
  ): void {
    const current = this.configs[configName];
    if (current) {
      // Creiamo l'oggetto aggiornato mantenendo il tipo corretto
      const updated = { ...current, ...updates } as EntityConfigs[K];
      if (!this.validateConfig(configName, updated)) {
        throw new Error(`Invalid configuration update for ${configName}`);
      }
      this.configs[configName] = updated;
    }
  }

  // Metodo per ottenere il validatore per un'entità specifica
  getValidator(entityType: Entity) {
    return configValidators[entityType];
  }

  // Metodo per validare singole proprietà
  validateProperty<K extends keyof BaseConfig>(
    entityType: Entity, 
    propertyName: K, 
    value: BaseConfig[K]
  ): boolean {
    const validator = configValidators[entityType];
    switch (propertyName) {
      case 'enabled':
        return validator.validateEnabled(value as boolean);
      case 'timeout':
        return validator.validateTimeout(value as number);
      case 'retryAttempts':
        return validator.validateRetryAttempts(value as number);
      default:
        return false;
    }
  }
}

// Implementazione dei validatori per BaseConfig
class BaseConfigValidators implements ConfigValidators<BaseConfig> {
  validateEnabled(value: boolean): boolean {
    return typeof value === 'boolean';
  }

  validateTimeout(value: number): boolean {
    return typeof value === 'number' && value > 0 && value <= 60000; // max 60 secondi
  }

  validateRetryAttempts(value: number): boolean {
    return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 10;
  }
}

// Validatori per configurazioni specifiche delle entità
class OrderConfigValidators extends BaseConfigValidators implements ConfigValidators<EntityConfigs['orderConfig']> {
  validateEntityType(value: 'order'): boolean {
    return value === 'order';
  }
}

class MenuConfigValidators extends BaseConfigValidators implements ConfigValidators<EntityConfigs['menuConfig']> {
  validateEntityType(value: 'menu'): boolean {
    return value === 'menu';
  }
}

class TableConfigValidators extends BaseConfigValidators implements ConfigValidators<EntityConfigs['tableConfig']> {
  validateEntityType(value: 'table'): boolean {
    return value === 'table';
  }
}

class PaymentConfigValidators extends BaseConfigValidators implements ConfigValidators<EntityConfigs['paymentConfig']> {
  validateEntityType(value: 'payment'): boolean {
    return value === 'payment';
  }
}

// Istanziazione dei validatori
export const configValidators = {
  order: new OrderConfigValidators(),
  menu: new MenuConfigValidators(),
  table: new TableConfigValidators(),
  payment: new PaymentConfigValidators()
} as const;

// Esporta anche le classi dei validatori per uso esterno
export { BaseConfigValidators, OrderConfigValidators, MenuConfigValidators, TableConfigValidators, PaymentConfigValidators };

// Uso pratico con validazione:
export const configSystem = new RestaurantConfigSystem();

// Esempi di configurazioni valide
try {
  configSystem.setConfig('orderConfig', {
    enabled: true,
    timeout: 5000,
    retryAttempts: 3,
    entityType: 'order'
  }); // ✅ Corretto
  console.log('Order config impostata con successo');

  configSystem.setConfig('menuConfig', {
    enabled: true,
    timeout: 2000,
    retryAttempts: 1,
    entityType: 'menu'
  }); // ✅ Corretto
  console.log('Menu config impostata con successo');

  configSystem.setConfig('paymentConfig', {
    enabled: true,
    timeout: 15000,
    retryAttempts: 5,
    entityType: 'payment'
  }); // ✅ Corretto
  console.log('Payment config impostata con successo');

} catch (error) {
  console.error('Errore nella configurazione:', error);
}

// Esempi di validazione individuale delle proprietà
const orderValidator = configSystem.getValidator('order');
console.log('Timeout valido:', orderValidator.validateTimeout(5000)); // ✅ true
console.log('Timeout non valido:', orderValidator.validateTimeout(-100)); // ❌ false
console.log('Retry attempts validi:', orderValidator.validateRetryAttempts(3)); // ✅ true
console.log('Retry attempts non validi:', orderValidator.validateRetryAttempts(15)); // ❌ false

// Validazione tramite metodo di sistema
console.log('Proprietà timeout valida:', configSystem.validateProperty('order', 'timeout', 3000)); // ✅ true
console.log('Proprietà enabled valida:', configSystem.validateProperty('menu', 'enabled', true)); // ✅ true

// Aggiornamento parziale con validazione
try {
  configSystem.updateConfig('orderConfig', {
    timeout: 10000
  }); // ✅ Aggiorna solo il timeout
  console.log('Config aggiornata con successo');
} catch (error) {
  console.error('Errore nell\'aggiornamento:', error);
}

// Esempi di configurazioni non valide che generano errori:
try {
  configSystem.setConfig('orderConfig', {
    enabled: true,
    timeout: -1000, // ❌ Timeout non valido
    retryAttempts: 3,
    entityType: 'order'
  });
} catch (error) {
  console.error('Configurazione non valida catturata:', (error as Error).message);
}

try {
  configSystem.setConfig('menuConfig', {
    enabled: true,
    timeout: 5000,
    retryAttempts: 20, // ❌ Troppi tentativi
    entityType: 'menu'
  });
} catch (error) {
  console.error('Configurazione non valida catturata:', (error as Error).message);
}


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


