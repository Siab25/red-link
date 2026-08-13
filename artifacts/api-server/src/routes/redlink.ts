import { Router, type IRouter } from "express";
import { RedlinkStatusResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/redlink/status", (_req, res) => {
  const data = RedlinkStatusResponse.parse({
    name: "REDLINK",
    status: "online",
    phase: "foundation",
    mission:
      "A first-aid learning and emergency-response hub for the Edgar Lungu National STEM Secondary School Red Cross Club.",
  });

  res.json(data);
});

export default router;