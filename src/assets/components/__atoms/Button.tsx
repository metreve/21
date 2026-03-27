import "../../../index.css";

function Button({Text}: {Text: string}) {
  return (
    <div className="bg-[rgba(92,165,165,0.1)] text-[rgba(92,165,165,1)] rounded-[5px] p-2 max-h-[32px] self-center font-[Spartan] font-bold text-xs tracking-[-0.11px] hover:bg-[rgba(92,165,165,1)] hover:text-white cursor-pointer" >
        {Text}
    </div>
  )
}

export default Button