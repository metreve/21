import { jobs } from '../../utilities/Mapper.tsx'
import DeveloperContainer from '../__molecules/DeveloperContainer'

function DeveloperList() {
  return (
    <div className="flex flex-col w-[70%] self-center h-full gap-4">
        {jobs.map((job, i) => (
            <DeveloperContainer key={i} {...job} />
        ))}
    </div>
  )
}

export default DeveloperList