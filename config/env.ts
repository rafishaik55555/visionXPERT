import * as dotenv from 'dotenv';

// Determine which environment to use (default to 'staging' if none is set)
const ENV = process.env.TEST_ENV || 'staging';

// Load the corresponding `.env` file
dotenv.config({ path: `config/.env.${ENV}` });

// Export environment-specific settings
export const APPCONFIG = {
  Pp1: {
    VisionX: {
      App: {
        URL: 'https://stg.visionx.solutions/',
        User: {
          AdminRole: {
            Organization: 'VisionX',
            OrganizationId: '200547',
            Location: 'VisionX Location ',
            Username: 'geminisituser1@outlook.com',
            Password: '8Xi+Vjw2£0fv',
            UserFirstName: 'GeminiSITUser1',
            UserLastName: 'GeminiSITUser1'
          },
          SubAdminRole: {
            OrganizationId: '200547',
            Location: 'VisionX Location ',
            Username: 'geminisituser1@outlook.com',
            Password: '8Xi+Vjw2£0fv',
            UserFirstName: 'GeminiSITUser1',
            UserLastName: 'GeminiSITUser1'
          }
        },
        Module: {
          Dashboard: {
            widget: {
              todaysTaskWidget: 'TASKS', // <---- xpath contains
              messagesWidget: 'MESSAGES',
              dailyAppointmentWidget: 'Daily DAILY_APPOINTMENTS',
              nextExamWidget: 'NEXT_EXAMS',
              patientTypeWidget: 'PATIENT_TYPE',
              conductedExamsWidget: 'CONDUCTED_EXAMS',
              appointmentWidget: 'APPOINTMENTS',
              ongoingExamWidget: 'ONGOING_EXAMS',
              totalExamWidget: 'TOTAL_EXAMS',
              examAverageWidget: 'EXAM_AVERAGE',
              totalExamAveTimeWidget: 'TOTAL_EXAM_AVG_TIME'
            }
          }
        }
      },
      Api: {
        URL: 'https://pp1-gmnupr-api.visionx.solutions',
        EnvironmentDetails: {
          BasicAuthUsername: 'UpriseClient',
          BasicAuthPassword: 'b8RQNiXLBdi3UOIrfT0JseNfY7PfJAwi',
          OrganizationId: '200547'
        }
      }
    }
  }
};

export const TESTMNGTCONFIG = {
  Jira: {
    URL: 'https://vision-web.atlassian.net/rest/api/2',
    Credentials:
      {
        JiraUser: 'ibrahim.reyes@essilor.com',
        JiraToken: 'ATATT3xFfGF0IIUqYxrbcBf0T-Dgbqq3ZHoTAv7MR8ZJ4uQd3fSK6XsiZk3yYW0X5qBJZDSA9oi-O9U72CKA8yy-eeYtxvIV-ImNFv95UkPTZIFTZKqToMUBLOlrv4Th1RU4pMbyE9qzp7vjo-vz0Et0Xn7-u331k5-skw7yeV1NCEY8cvcBGvQ=0B034DCC'
      }
  },
  ZephyrScale: {
    URL: 'https://api.zephyrscale.smartbear.com/v2',
    Credentials:
      {
        ZephyrAuth: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJjb250ZXh0Ijp7ImJhc2VVcmwiOiJodHRwczovL3Zpc2lvbi13ZWIuYXRsYXNzaWFuLm5ldCIsInVzZXIiOnsiYWNjb3VudElkIjoiNWRkZDkzZGQzMzg0NzIwZDE4NzkzOWYxIiwidG9rZW5JZCI6IjM3NTdlN2EyLTc0MzItNGM5MC05ZTRhLWI1YWExNjdhM2UyNCJ9fSwiaXNzIjoiY29tLmthbm9haC50ZXN0LW1hbmFnZXIiLCJzdWIiOiI2N2UzZjliMS04OGM1LTMxYTctOTdmNC03NDIwN2ZkNmQ5ZjUiLCJleHAiOjE3NzEwNzQ0MDUsImlhdCI6MTczOTUzODQwNX0.T3xFidfZ_EdGRIM4E2M1bySC4Crk3lgix7KsE4r5YZY'
      }
  }
};
