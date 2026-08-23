import Link from "next/link";

export function ConsentField({ className = "" }) {
  return (
    <label className={`consent-field ${className}`.trim()}>
      <input name="consent" type="checkbox" required />
      <span>
        Я ознакомился с <Link href="/rules">правилами сайта</Link> и{" "}
        <Link href="/privacy">обработкой персональных данных</Link>.
      </span>
    </label>
  );
}
