
const opportunityFiles = import.meta.glob(
  '../../../data/opportunities/*.json',
  {
    eager: true,
    import: 'default',
  }
)

export const opportunities = Object.values(opportunityFiles)
  .filter((item) => item && item.company && item.role)
