<img width="947" height="753" alt="image" src="https://github.com/user-attachments/assets/571975cd-62e6-4522-995c-9793e19dad6d" />


eSignature App — שימוש ב-useState ו־Controlled Inputs

אפליקציית React קטנה שמדגימה:

שימוש ב־useState כדי לשמור ולרנדר שם ותאריך.

Controlled inputs — השדות מקבלים את הערך מה־state ומעדכנים אותו באירוע onChange.

קומפוננטת <Title> שמקבלת טקסט דרך children.

שימוש ב־useEffect לשינוי רקע העמוד (Side Effect).

מה זה useState?

useState הוא Hook שמאפשר לקומפוננטה לשמור מצב (state) בין רינדורים.
תחביר בסיסי:

const [value, setValue] = useState(initialValue);


value — הערך הנוכחי.

setValue(next) — פונקציה שמשנה את הערך וגורמת לרינדור מחדש.

initialValue — ערך התחלתי (מופעל ברינדור הראשון).

ביישום הזה:

name מחזיק את שם החתימה.

date מחזיק את התאריך.

כל שדה קלט הוא Controlled Input: ה-value שלו מגיע מה־state, וכל שינוי מפעיל setState.
