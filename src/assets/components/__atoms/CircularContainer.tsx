import "../../../index.css";

function CircularContainer({Color, Text}: {Color: string, Text: string}) {
  return (
    <div className="flex rounded-[12px] items-center justify-center min-w-[45px] p-3 max-w-[70px] max-h-3" style={{ backgroundColor: Color }}>
        <p className="font-[Spartan] font-bold text-white text-xs tracking-[-0.11px]">{Text}</p>
    </div>
  )
}

export default CircularContainer