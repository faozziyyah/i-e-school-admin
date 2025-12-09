/**
 * @openapi
 * /api/teams/send-message:
 *   post:
 *     summary: Send a message to Microsoft Teams
 *     tags:
 *       - Teams
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - webhookUrl
 *               - message
 *             properties:
 *               webhookUrl:
 *                 type: string
 *                 description: Microsoft Teams webhook URL
 *               message:
 *                 type: string
 *                 description: Message to send
 *     responses:
 *       200:
 *         description: Message sent successfully
 *       400:
 *         description: Invalid webhook URL or message
 *       500:
 *         description: Failed to send message
 */


import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {

    const { webhookUrl, message } = await request.json()

    if (!webhookUrl || !message) {
      return NextResponse.json(
        { error: "Webhook URL and message are required" },
        { status: 400 }
      )
    }

    if (!webhookUrl.includes("webhook.office.com") && !webhookUrl.includes("outlook.office.com")) {
      return NextResponse.json(
        { error: "Invalid Microsoft Teams webhook URL" },
        { status: 400 }
      )
    }

    const teamsMessage = {
      "@type": "MessageCard",
      "@context": "https://schema.org/extensions",
      summary: "i-eSchool Notification",
      themeColor: "6264A7",
      title: "i-eSchool Admin Panel",
      sections: [
        {
          activityTitle: "New Message",
          activitySubtitle: new Date().toLocaleString(),
          text: message,
        },
      ],
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(teamsMessage),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Teams API error:", errorText)
      return NextResponse.json(
        { error: "Failed to send message to Teams", details: errorText },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: "Message sent to Microsoft Teams successfully",
    })
  } catch (error) {
    console.error("Error sending to Teams:", error)
    return NextResponse.json(
      {
        error: "Failed to send message to Teams",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    )
  }
}
