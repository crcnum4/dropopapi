import {Router, Response, Request} from 'express'
import { AuthHeaders, CustomRequest } from '../config/CustomRequest';
import { sigAuth } from '../middleware/sigAuth';
import {Account, Collection, ICollection} from '../models'

const router = Router();

router.get('/test', async(_req: Request, res: Response) => res.send("collection route"));

router.post('/', sigAuth, async(
  req: CustomRequest<ICollection, AuthHeaders>,
  res: Response
) => {
  const newCollection = req.body;
  if (!req.auth || !req.auth.authenticated) {
    return res.status(401).json({message: "Not Authorized."})
  }
  try {
    if ( await Collection.exists({urlName: newCollection.urlName}) ) {
      return res.status(400).json({field: "urlName", message: "Url taken"})
    }


    newCollection.owner = req.auth.id;
    
    const collection = await Collection.create(newCollection);
    return res.json(collection);
  } catch (err: any) {
    console.error(err.message);
    return res.json({error: err}) 
  }
})

router.get('/key/:collectionPda',
  async (req: Request<{collectionPda: string}>, res: Response) => {
    const collection = await Collection.findOne({pda: req.params.collectionPda})
    if (!collection) {
      return res.status(404).send("Collection not found");
    }
    return res.json(collection);
  }
)

router.get("/name/:collectionName",
  async (req: Request<{collectionName: string}>, res: Response) => {
    const collection = await Collection.findOne({urlName: req.params.collectionName})
    if (!collection) {
      return res.status(404).send('Collection not found');
    }
  }
)
