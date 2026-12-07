// Skryté pole proti spamovacím botům. Člověk ho nevidí ani nevyplní;
// bot ho vyplní a server takovou poptávku zahodí (viz /api/lead).
export default function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Web (nevyplňujte)
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
