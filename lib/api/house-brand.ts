import { HouseBrandResponse } from '@/types/api/house-brand';

export async function getHouseBrandData(): Promise<HouseBrandResponse> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    data: [
      {
        "month": "Jul-24",
        "The Magnet": 0,
        "Verno": 14,
        "ELON": 7,
        "ไซส์ลาเซลล์ ELON": 2,
        "SENIX THAILAND": 0
      },
      {
        "month": "Aug-24",
        "The Magnet": 3,
        "Verno": 17,
        "ELON": 27,
        "ไซส์ลาเซลล์ ELON": 5,
        "SENIX THAILAND": 0
      },
      {
        "month": "Sep-24",
        "The Magnet": 0,
        "Verno": 11,
        "ELON": 21,
        "ไซส์ลาเซลล์ ELON": 0,
        "SENIX THAILAND": 0
      },
      {
        "month": "Oct-24",
        "The Magnet": 0,
        "Verno": 14,
        "ELON": 15,
        "ไซส์ลาเซลล์ ELON": 0,
        "SENIX THAILAND": 0
      },
      {
        "month": "Nov-24",
        "The Magnet": 0,
        "Verno": 23,
        "ELON": 16,
        "ไซส์ลาเซลล์ ELON": 1,
        "SENIX THAILAND": 0
      },
      {
        "month": "Dec-24",
        "The Magnet": 0,
        "Verno": 23,
        "ELON": 8,
        "ไซส์ลาเซลล์ ELON": 0,
        "SENIX THAILAND": 0
      },
      {
        "month": "Jan-25",
        "The Magnet": 0,
        "Verno": 26,
        "ELON": 16,
        "ไซส์ลาเซลล์ ELON": 0,
        "SENIX THAILAND": 0
      },
      {
        "month": "Feb-25",
        "The Magnet": 0,
        "Verno": 27,
        "ELON": 8,
        "ไซส์ลาเซลล์ ELON": 0,
        "SENIX THAILAND": 0
      },
      {
        "month": "Mar-25",
        "The Magnet": 0,
        "Verno": 36,
        "ELON": 3,
        "ไซส์ลาเซลล์ ELON": 0,
        "SENIX THAILAND": 0
      },
      {
        "month": "Apr-25",
        "The Magnet": 0,
        "Verno": 33,
        "ELON": 12,
        "ไซส์ลาเซลล์ ELON": 0,
        "SENIX THAILAND": 0
      },
      {
        "month": "May-25",
        "The Magnet": 1,
        "Verno": 42,
        "ELON": 9,
        "ไซส์ลาเซลล์ ELON": 7,
        "SENIX THAILAND": 0
      },
      {
        "month": "Jun-25",
        "The Magnet": 2,
        "Verno": 16,
        "ELON": 2,
        "ไซส์ลาเซลล์ ELON": 0,
        "SENIX THAILAND": 2
      },
      {
        "month": "Jul-25",
        "The Magnet": 5,
        "Verno": 18,
        "ELON": 5,
        "ไซส์ลาเซลล์ ELON": 0,
        "SENIX THAILAND": 6
      }
    ]
  };
}
