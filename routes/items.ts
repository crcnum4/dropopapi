import {Router, Response, Request} from 'express';
import { Document, ObjectId } from 'mongoose';
import { AuthHeaders, CustomRequest } from '../config/CustomRequest';
import { sigAuth } from '../middleware/sigAuth';
import { Item, IItem, Store, Collection, ICollection, CollectionModel, IStore } from '../models';

const router = Router();

router.get('/test', async(_req: Request, res: Response) => res.send("Item Route"))

router.post(
  '/:storeId',
  async (
    req: CustomRequest<IItem[], AuthHeaders, {
      storeId: string
    }>,
    res: Response
  ) => {
    if (!req.auth || !req.auth.authenticated) {
      return res.status(401).json({message: "Not Authorized"})
    }

    // TODO: add try catch.  

    let store = await Store.findById(req.params.storeId).orFail()
      .populate<{collection: Document<ObjectId> & ICollection}>('collection');

    if (req.auth.id != store.collection.owner) {
      return res.status(401).json("Only owner can add unminted items to collection store");
    }

    let newItems = req.body.map<IItem>(item => item.store = store.id);

    let items = Item.create(newItems)

    res.json(items);
  }
)

router.get(
  '/:method/:key',
  async (
    req: Request<{
      method: "name" | "key" | "id"
      key: string
    }>,
    res: Response
  ) => {
    let store;
    try {
      switch (req.params.method) {
        case "name":
          const collection = await Collection.findOne({urlName: req.params.key}).orFail(new Error('Collection Not Found'))
          store = await Store.findOne({collection: collection.id}).orFail(new Error("Store Not Found"))
          break;
        case "key":
          store = await Store.findOne({collection: req.params.key}).orFail(new Error("Store Not Found"))
          break;
        case "id":
          store = await Store.findById(req.params.key).orFail(new Error("Store Not found"))
      }
    } catch (e) {
      if (e instanceof Error) {
        return res.status(404).json({message: e.message});
      }
      return res.status(500).json(e);
    }

    // got a store
    return res.json(store);
  }
)

router.post(
  '/startMint/:itemId',
  sigAuth, // will be authed by the buyer
  async(
    req: CustomRequest<{}, AuthHeaders, {itemId: string}>,
    res: Response
  ) => {
    return res.send("this will add both a timestamp and a pda for the attempted mint. if another mint is attempted first if before timestamp then will be instantly failed. After the timestamp it will check for the PDA on the chain");
  }
)

router.post(
  '/finishMint/:itemId',
  sigAuth, // will be authenticated by the server.
  async(
    req: CustomRequest<{}, AuthHeaders, {itemId: string}>,
    res: Response,
  ) => {
    return res.send("this will remove the item from the database as purchased. And add it to our NFT collection");
  }
)