import {Router, Request, Response} from 'express';
import {Staker, StakerModel} from '../models';

const router = Router();

router.get("/test", (_req: Request, res: Response) => {
  res.json({message: "active"})
})

router.post("/", async(req: Request<{}, {}, StakerModel>, res: Response) => {
  try {
    console.log(req.body.urlIdentifier);
    const staker = await Staker.create(req.body); 
    return res.status(201).json(staker);
  } catch (error: any) {
    console.error(error.message);
    return res.status(500).json({error, message: `Server error: ${error.message}`})
  }
})

router.get(
  "/:urlIdentifier", 
  async (req: Request<{urlIdentifier: string}>, res: Response) => {
    try {

      const staker = await Staker
        .findOne()
        .where("urlIdentifier")
        .equals(req.params.urlIdentifier);
      if (!staker) {
        return res.status(404).json({error: {message: "Invalid Identifier"}})
      }
      return res.json(staker);
    } catch (error: any) {
      console.error(error.message);
      return res.status(500).json({error, message: `Server error: ${error.message}`})
    }
  }
)

export default router;