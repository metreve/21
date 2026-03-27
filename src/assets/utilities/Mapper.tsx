import type { Main } from '../../Types.tsx'
import rawData from '../../../data.json'

export const jobs: Main[] = rawData.map(job => ({
    IsFeatured: job.featured,
    Name: job.company,
    Description: job.position,
    Date: job.postedAt,
    Image: job.logo,
    IsNew: job.new,
    WorkCommitment: job.contract,
    WorkEnvironment: job.location,
    Languages: job.languages,
    Tools: job.tools,
}))