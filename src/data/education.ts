const georgiaTechTranscriptFilename = "Zaw_Lin_Than_GT_Transcript.pdf";
const santaMonicaTranscriptFilename = "Zaw_Lin_Than_SMC_Transcript.pdf";
const georgiaTechTranscript = import.meta.env.BASE_URL + georgiaTechTranscriptFilename;
const santaMonicaTranscript = import.meta.env.BASE_URL + santaMonicaTranscriptFilename;

export const education = [
    {
        institution: "Georgia Institute of Technology",
        duration: "Aug 2026 – May 2028 (Expected)",
        degree: "Bachelor of Science in Computer Science",
        gpa: "4.00",
        threads: "Artificial Intelligence and Information Internetworks",
        transcript: {
            downloadFilename: georgiaTechTranscriptFilename,
            previewUrl: georgiaTechTranscript,
            downloadUrl: georgiaTechTranscript,

        },
    },
    {
        institution: "Santa Monica College",
        duration: "Jan 2024 – Jun 2026",
        degree: "Associate of Science in Computer Science",
        gpa: "4.00",
        transcript: {
            previewUrl: santaMonicaTranscript,
            downloadUrl: santaMonicaTranscript,
            downloadFilename: santaMonicaTranscriptFilename,
        },  
    }
]