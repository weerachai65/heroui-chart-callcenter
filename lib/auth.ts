import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";



export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60, // 8 ชั่วโมง (28800 วินาที)
    updateAge: 60 * 60, // อัปเดต session ทุก 1 ชั่วโมง (3600 วินาที)
  },
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }
        try {
          const response = await fetch(
            "https://spdrebroso.bilspeqeglqacrlp.com/dev/dev_private_key_bi",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "User-Agent": "ph43rubawrlwlthejuhis5et",
              },
              body: JSON.stringify({
                employeecode: credentials.username,
                password: credentials.password,
                appname: "Proactive Marketing",
              }),
            },
          );
          if (!response.ok) {
            return null;
          }
          const data = await response.json().catch(() => null);
          console.log("data from API", data);
          if (!data) {
            return null;
          }
          // ดึงข้อมูลจาก array แรกใน data.data (ถ้ามี)
          const mainData = Array.isArray(data?.data) ? data.data[0] : {};
          const employeeCode =
            mainData?.employeeCode ||
            mainData?.employeecode ||
            mainData?.employee_code ||
            data?.id ||
            credentials.username;
          // ดึงชื่อเต็มจาก mainData ก่อนทุกกรณี
          const employeeName =
            mainData?.fullname || mainData?.fullName || mainData?.full_name || mainData?.name || "";
          // ถ้าไม่มีชื่อเต็ม ให้ fallback เป็น firstname + lastname หรือ employeeCode
          const firstName = mainData?.firstname || mainData?.firstName || mainData?.first_name || "";
          const lastName = mainData?.lastname || mainData?.lastName || mainData?.last_name || "";
          const displayName =
            employeeName || (firstName && lastName ? `${firstName} ${lastName}` : firstName || lastName || employeeCode);
          const email =
            mainData?.email || data?.email || `${employeeCode}@example.com`;
          // ดึงตำแหน่งงานจาก API
          const positionName =
            mainData?.positionname ||
            mainData?.positionName ||
            mainData?.position_name ||
            "";
          // รวมข้อมูลทั้งหมดจาก API เข้าไปใน object
          var _data = {
            ...mainData,
            id: employeeCode,
            name: displayName,
            email,
            // ตรงนี้คือข้อมูลรูปภาพที่เราจะนำไปใช้
            image: mainData?.pictureuser || mainData?.image || undefined,
            role: mainData?.role || data?.role || "user",
            apiToken: mainData?.token || mainData?.apiToken || data?.token,
            positionname: positionName,
            raw: data,
          };
          console.log("data return", _data);
          console.log("positionname from API:", positionName);
          return _data;
        } catch (error) {
          console.error("Login authorize error:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.role = user.role;
        token.apiToken = (user as any).apiToken;
        token.raw = (user as any).raw;
        token.image = user.image;
        token.positionname = (user as any).positionname;
        console.log("JWT token positionname:", token.positionname);
        
        // เก็บเวลาที่ล็อกอินครั้งแรก
        token.iat = Math.floor(Date.now() / 1000);
      }
      
      // ตรวจสอบว่า token หมดอายุหรือยัง
      const tokenAge = Math.floor(Date.now() / 1000) - (token.iat as number || 0);
      if (tokenAge > 8 * 60 * 60) {
        // หมดอายุหลังจาก 8 ชั่วโมง
        console.log("Token expired, user needs to re-login");
        return null; // บังคับให้ล็อกอินใหม่
      }
      
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.name = token.name as string;
        session.user.email = token.email as string;
        session.user.role = token.role as string;
        (session as any).apiToken = token.apiToken;
        (session as any).raw = token.raw;
        // --- เพิ่มบรรทัดนี้เพื่อส่งข้อมูลรูปภาพจาก token ไปยัง session.user ---
        session.user.image = token.image as string; // หรือ token.image || null; ถ้าต้องการให้เป็น null ได้
        // เพิ่มตำแหน่งงานใน session
        (session.user as any).positionname = token.positionname as string;
       
      }
      return session;
    },
  },
});