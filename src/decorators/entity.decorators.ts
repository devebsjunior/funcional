const ENTITY_KEY = Symbol("entity");

export interface EntityMetadata {
  tableName: string;
}

export function Entity(tableName: string): ClassDecorator {
  return (target: any) => {
    target[ENTITY_KEY] = { tableName };  
  };
}

export function getEntityMetadata(Model: any): EntityMetadata | undefined {
  return Model[ENTITY_KEY];
}
