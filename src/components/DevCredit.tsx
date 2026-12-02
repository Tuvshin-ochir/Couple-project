// Хөгжүүлэгчийн гарын үсэг — хуудас бүрийн хамгийн доор
export const DEV_IG = "https://www.instagram.com/7uvshu/?hl=en";

export default function DevCredit() {
  return (
    <p className="dev-credit">
      Developed by{" "}
      <a href={DEV_IG} target="_blank" rel="noopener noreferrer">
        7uvshu
      </a>
    </p>
  );
}
