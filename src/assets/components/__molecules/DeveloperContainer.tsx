import Button from "../__atoms/Button.tsx";
import CircularContainer from "../__atoms/CircularContainer.tsx";
import type { Main } from "../Types.tsx";

function DeveloperContainer({
  IsFeatured,
  Name,
  Description,
  Date,
  Image,
  IsNew,
  WorkCommitment,
  WorkEnvironment,
  Languages,
  Tools,
}: Main) {
  return (
    <div
      className="w-full rounded-[5px] bg-[rgba(255,255,255,1)] h-[150px] flex flex-row justify-between p-2 pl-9 max-w-[1110px] shadow-[0px_15px_20px_-5px_rgba(13,113,130,0.15)]"
      style={
        IsFeatured
          ? { borderLeft: "4px solid rgba(92,165,165,1)", paddingLeft: "32px" }
          : {}
      }
    >
      {/* Left Side */}
      <div className="flex flex-row gap-4">
        <img src={Image} alt={Name} />
        <div className="flex flex-col gap-0.3">
          <div className="flex flex-row gap-2 items-center">
            <p className="font-[Spartan] text-[rgba(92,165,165,1)] font-bold">
              {Name}
            </p>
            {IsNew && (
              <CircularContainer Color={"rgba(92,165,165,1)"} Text={"NEW!"} />
            )}
            {IsFeatured && (
              <CircularContainer Color={"rgba(43,57,57,1)"} Text={"FEATURED"} />
            )}
          </div>

          <p className="font-[Spartan] font-bold hover:text-[rgba(92,165,165,1)] cursor-pointer">{Description}</p>

          <div className="flex flex-row items-center gap-2 text-[rgba(150,163,163,1)] text-sm font-[Spartan]">
            <span>{Date}</span>
            <span>•</span>
            <span>{WorkCommitment}</span>
            <span>•</span>
            <span>{WorkEnvironment}</span>
          </div>
        </div>
      </div>


{/* Right Side */}
      <div className="flex flex-row gap-3">
  {Languages.map((lang: string, i: number) => (
    <Button key={i} Text={lang} />
  ))}

  {Tools.map((tool: string, i: number) => (
    <Button key={i} Text={tool} />
  ))}
</div>
    </div>
  );
}

export default DeveloperContainer;
