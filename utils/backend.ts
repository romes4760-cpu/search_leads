import axios from "axios";

export const getLeads = async (search: string, appId: string) => {
  if (search === "")
    return { data: [], message: "Not Searching", success: false };
  try {
    const res = await axios.post(
      `https://api.tapeapp.com/v1/record/filter/app/${appId}`,
      {
        filters: [
          {
            field_id: "655784",
            field_type: "SINGLE_TEXT",
            match_type: "contains",
            values: [{ value: search }],
            type: "text",
          },
        ],
      },
      {
        auth: {
          username: process.env.NEXT_PUBLIC_USER_TOKEN!,
          password: "",
        },
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return {
      data: res.data.records || [],
      message: "Successfully Fetch Data",
      success: true,
    };
  } catch (err: any) {
    console.error("API Error:", err.response?.data || err.message);
    return { data: [], message: "Error Fetching Data", success: false };
  }
};

export const getLead = async (id: number) => {
  try {
    const res = await axios.get(`https://api.tapeapp.com/v1/record/${id}`, {
      headers: {
        Authorization: process.env.NEXT_PUBLIC_USER_TOKEN!,
      },
    });

    return {
      data: res.data || [],
      message: "Successfully Finding Data",
      success: true,
    };
  } catch (err: any) {
    console.error("API Error:", err.response?.data || err.message);
    return { data: [], message: "Error Finding Data", success: false };
  }
};
