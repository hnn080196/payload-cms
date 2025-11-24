import * as migration_20251121_074844_initial_schema from './20251121_074844_initial_schema';
import * as migration_20251121_081119_add_products_collection from './20251121_081119_add_products_collection';
import * as migration_20251121_082229_update_shipdate_to_number from './20251121_082229_update_shipdate_to_number';
import * as migration_20251121_084126_remove_product_from_bundles from './20251121_084126_remove_product_from_bundles';
import * as migration_20251121_091534_add_product_tabs from './20251121_091534_add_product_tabs';

export const migrations = [
  {
    up: migration_20251121_074844_initial_schema.up,
    down: migration_20251121_074844_initial_schema.down,
    name: '20251121_074844_initial_schema',
  },
  {
    up: migration_20251121_081119_add_products_collection.up,
    down: migration_20251121_081119_add_products_collection.down,
    name: '20251121_081119_add_products_collection',
  },
  {
    up: migration_20251121_082229_update_shipdate_to_number.up,
    down: migration_20251121_082229_update_shipdate_to_number.down,
    name: '20251121_082229_update_shipdate_to_number',
  },
  {
    up: migration_20251121_084126_remove_product_from_bundles.up,
    down: migration_20251121_084126_remove_product_from_bundles.down,
    name: '20251121_084126_remove_product_from_bundles',
  },
  {
    up: migration_20251121_091534_add_product_tabs.up,
    down: migration_20251121_091534_add_product_tabs.down,
    name: '20251121_091534_add_product_tabs'
  },
];
