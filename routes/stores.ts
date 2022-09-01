import {Router, Response, Request} from 'express'
import {AuthHeaders, CustomRequest} from '../config/CustomRequest'
import { sigAuth } from '../middleware/sigAuth';
import { Store, IStore, Collection, Account } from '../models';

const router = Router();

router.get('/test', async(_req: Request, res: Response) => res.send("Store route"));

router.post(
  '/:method/:collectionKey',
  async(
    req: CustomRequest<IStore, AuthHeaders, {
      method: "key" | "id"
      collectionKey: string
    }>,
    res: Response
  ) => {

    if (!req.auth || !req.auth.authenticated) {
      return res.status(401).json({message: "Not Authorized."})
    }

    let collection;
    switch (req.params.method) {
      case "id":
        collection = await Collection.findById(req.params.collectionKey);
        break;
      case "key":
        collection = await Collection.findOne({pda: req.params.collectionKey})
        break;
    }

    if (!collection) {
      return res.status(404).json({message: "Collection not found"})
    }

    if (collection.owner != req.auth.id) {
      return res.status(401).json({message: "Only collection owner can create store for this collection"})
    }

    const newStore = req.body;

    newStore.collection = collection.id;

    // TODO add try catch
    const store = await Store.create(newStore);

    res.json(store);

  }
)

router.get(
  '/:method/:collectionKey',
  async (
    req: Request<{
      method: "key" | "id",
      collectionKey: string,
    }>,
    res: Response,
  ) => {
    let collection;
    switch (req.params.method) {
      case "id":
        collection = await Collection.findById(req.params.collectionKey);
        break;
      case "key":
        collection = await Collection.findOne({pda: req.params.collectionKey})
        break;
    }

    if (!collection) {
      return res.status(404).json({message: "Collection not found"})
    }

    return res.json(collection);
  }
)