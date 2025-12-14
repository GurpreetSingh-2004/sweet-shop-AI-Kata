import { Request, Response } from 'express';
import { SweetService } from '../services/sweet.service';
import { CreateSweetRequest, UpdateSweetRequest, SearchQuery } from '../types';
import { validationResult } from 'express-validator';

const sweetService = new SweetService();

export class SweetController {
  async create(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const data: CreateSweetRequest = req.body;
      const sweet = await sweetService.create(data);
      res.status(201).json(sweet);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async findAll(req: Request, res: Response): Promise<void> {
    try {
      const sweets = await sweetService.findAll();
      res.status(200).json(sweets);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async search(req: Request, res: Response): Promise<void> {
    try {
      const query: SearchQuery = {
        name: req.query.name as string,
        category: req.query.category as string,
        minPrice: req.query.minPrice ? parseFloat(req.query.minPrice as string) : undefined,
        maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined,
      };

      const sweets = await sweetService.search(query);
      res.status(200).json(sweets);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const id = parseInt(req.params.id);
      const data: UpdateSweetRequest = req.body;
      const sweet = await sweetService.update(id, data);

      if (!sweet) {
        res.status(404).json({ error: 'Sweet not found' });
        return;
      }

      res.status(200).json(sweet);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const deleted = await sweetService.delete(id);

      if (!deleted) {
        res.status(404).json({ error: 'Sweet not found' });
        return;
      }

      res.status(200).json({ message: 'Sweet deleted successfully' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async purchase(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const quantity = parseInt(req.body.quantity || '1');

      if (quantity <= 0) {
        res.status(400).json({ error: 'Quantity must be greater than 0' });
        return;
      }

      const sweet = await sweetService.purchase(id, quantity);
      res.status(200).json(sweet);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async restock(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const quantity = parseInt(req.body.quantity || '0');

      if (quantity <= 0) {
        res.status(400).json({ error: 'Quantity must be greater than 0' });
        return;
      }

      const sweet = await sweetService.restock(id, quantity);
      res.status(200).json(sweet);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}

