import type { CollectionConfig } from 'payload'
import { isAdmin } from '../access'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'rating'],
  },
  access: {
    read: () => true,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Info',
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
            },
            {
              name: 'type',
              type: 'select',
              required: true,
              options: [
                {
                  label: 'Machine',
                  value: 'machine',
                },
                {
                  label: 'Accessory',
                  value: 'accessory',
                },
              ],
              defaultValue: 'machine',
            },
            {
              name: 'description',
              type: 'textarea',
            },
            {
              name: 'rating',
              type: 'number',
              min: 1,
              max: 5,
              admin: {
                step: 0.1,
                description: 'Product rating from 1 to 5 stars',
              },
            },
            {
              name: 'bundles',
              type: 'array',
              label: 'Product Bundles',
              fields: [
                {
                  name: 'name',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'description',
                  type: 'textarea',
                },
                {
                  name: 'accessories',
                  type: 'relationship',
                  relationTo: 'products',
                  hasMany: true,
                  filterOptions: {
                    type: {
                      equals: 'accessory',
                    },
                  },
                  admin: {
                    description: 'Accessories included in this bundle',
                  },
                },
                {
                  name: 'images',
                  type: 'relationship',
                  relationTo: 'media',
                  hasMany: true,
                  required: true,
                  admin: {
                    description: 'Bundle-specific images',
                  },
                },
                {
                  name: 'shipDate',
                  type: 'number',
                  min: 0,
                  admin: {
                    description: 'Number of work days until shipping',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Specifications',
          fields: [
            {
              name: 'specs_description',
              type: 'richText',
              label: 'Description',
            },
            {
              name: 'specs_membership',
              type: 'richText',
              label: 'Membership',
            },
            {
              name: 'specs_construction',
              type: 'richText',
              label: 'Construction',
            },
            {
              name: 'specs_dimensions_weight',
              type: 'richText',
              label: 'Dimensions and Weight',
            },
            {
              name: 'specs_specs',
              type: 'richText',
              label: 'Specs',
            },
          ],
        },
        {
          label: 'Competition List',
          fields: [
            {
              name: 'competition_list',
              type: 'array',
              label: 'Competition Features',
              fields: [
                {
                  name: 'features',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'competition',
                  type: 'checkbox',
                  label: 'Competition',
                  defaultValue: false,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
