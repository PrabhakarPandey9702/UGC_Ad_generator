import { Request, Response } from "express";
import { verifyWebhook } from "@clerk/express/webhooks";
import { prisma } from "../configs/prisma.js";
import * as Sentry from "@sentry/node"

const clerkWebhooks = async (req: Request, res: Response)=>{

    console.log("🔥🔥🔥 CLERK WEBHOOK HIT 🔥🔥🔥");


    try {
        const evt: any = await verifyWebhook(req);

        // Getting Data from request
        const { data, type } = evt;

        console.log("WEBHOOK TYPE:", type);
        console.log("WEBHOOK DATA:", JSON.stringify(data, null, 2));

        // Switch Case for different Events 
        switch(type) {
            case "user.created": {
                await prisma.user.create({
                    data: {
                        id: data.id,
                        email: data?.email_addresses[0]?.email_address,
                        name: data?.first_name + " " + data?.last_name,
                        image: data?.image_url,
                    }
                })
                break;
            }

             case "user.updated": {
                await prisma.user.update({
                    where:{
                        id: data.id
                    },
                    data: {                      
                        email: data?.email_addresses[0]?.email_address,
                        name: data?.first_name + " " + data?.last_name,
                        image: data?.image_url,
                    }
                })
                break;
            }

            case "user.deleted": {
                await prisma.user.delete({ where:{  id: data.id  }})
                break;
            }

      case "paymentAttempt.updated": {
    console.log("🔥🔥🔥 PAYMENT WEBHOOK RECEIVED 🔥🔥🔥");

    const status = data?.status;
    const chargeType = data?.charge_type;
    const clerkUserId = data?.payer?.user_id;
    const planId = data?.subscription_items?.[0]?.plan?.slug;

    console.log("🔥 Status:", status);
    console.log("🔥 Charge Type:", chargeType);
    console.log("🔥 Payer ID:", clerkUserId);
    console.log("🔥 Plan:", planId);

    if (
        (chargeType === "recurring" || chargeType === "checkout") &&
        status === "paid"
    ) {
        const credits = {
            pro: 80,
            premium: 240,
        };

        if (!clerkUserId) {
            console.log("❌ Payer user ID not found");
            break;
        }

        if (!planId || !(planId in credits)) {
            console.log("❌ Invalid plan:", planId);
            break;
        }

        const validPlanId = planId as keyof typeof credits;

        console.log(
            "💰 Credits to add:",
            credits[validPlanId]
        );

        try {
            const updatedUser = await prisma.user.update({
                where: {
                    id: clerkUserId,
                },
                data: {
                    credits: {
                        increment: credits[validPlanId],
                    },
                },
            });

            console.log("✅ DATABASE UPDATED!");
            console.log(
                "✅ New credits:",
                updatedUser.credits
            );

        } catch (error) {
            console.log("❌ DATABASE UPDATE FAILED:", error);
            throw error;
        }
    }

    break;
}
            default:
                break;
        }
        res.json({message: "Webhook Recieved : " + type})
    } catch (error: any) {
        Sentry.captureException(error)
        res.status(500).json({message: error.message});
        
    }
}

export default clerkWebhooks;