import Window from './Window'


export default function ResumeWindow({ onClose, onFocus, zIndex }: { onClose: () => void; onFocus?: (id: string) => void; zIndex?: number }) {
  return (
    <Window id="resume" title="Resume" onClose={onClose} onFocus={onFocus} zIndex={zIndex}>
      <div className="p-4">

        <iframe
          src="/resume.pdf" // Corrected path
          width="100%"
          height="1090"
          title="Resume"
        />
      </div>
    </Window>
  )
}
