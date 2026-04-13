import jalaliMoment from 'jalali-moment';

export const amountFormatter = (amount) => {
  const formattedAmount = new Intl.NumberFormat('fa-IR').format(amount);

  return formattedAmount;
};

export const dateFormatter = (date, seprator = '/') => {
  const formattedDate = jalaliMoment(date).format(
    `jYYYY${seprator}jMM${seprator}jDD`,
  );

  return formattedDate;
};

export function getNormalAmount(formattedNum) {
  const persianToEnglish = (s) =>
    s.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d).toString());
  const normalizedValue = persianToEnglish(formattedNum);

  const rawValue = normalizedValue.replace(/\D/g, '');

  const normalNum = rawValue === '' ? 0 : Number(rawValue);

  return normalNum;
}
