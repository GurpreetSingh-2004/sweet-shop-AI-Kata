import pool from '../config/database';
import { Sweet, CreateSweetRequest, UpdateSweetRequest, SearchQuery } from '../types';

export class SweetService {
  async create(data: CreateSweetRequest): Promise<Sweet> {
    const { name, category, price, quantity } = data;

    const result = await pool.query(
      'INSERT INTO sweets (name, category, price, quantity) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, category, price, quantity]
    );

    return result.rows[0];
  }

  async findAll(): Promise<Sweet[]> {
    const result = await pool.query('SELECT * FROM sweets ORDER BY created_at DESC');
    return result.rows;
  }

  async findById(id: number): Promise<Sweet | null> {
    const result = await pool.query('SELECT * FROM sweets WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async search(query: SearchQuery): Promise<Sweet[]> {
    let sql = 'SELECT * FROM sweets WHERE 1=1';
    const params: any[] = [];
    let paramCount = 1;

    if (query.name) {
      sql += ` AND name ILIKE $${paramCount}`;
      params.push(`%${query.name}%`);
      paramCount++;
    }

    if (query.category) {
      sql += ` AND category ILIKE $${paramCount}`;
      params.push(`%${query.category}%`);
      paramCount++;
    }

    if (query.minPrice !== undefined) {
      sql += ` AND price >= $${paramCount}`;
      params.push(query.minPrice);
      paramCount++;
    }

    if (query.maxPrice !== undefined) {
      sql += ` AND price <= $${paramCount}`;
      params.push(query.maxPrice);
      paramCount++;
    }

    sql += ' ORDER BY created_at DESC';

    const result = await pool.query(sql, params);
    return result.rows;
  }

  async update(id: number, data: UpdateSweetRequest): Promise<Sweet | null> {
    const updates: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (data.name !== undefined) {
      updates.push(`name = $${paramCount}`);
      values.push(data.name);
      paramCount++;
    }

    if (data.category !== undefined) {
      updates.push(`category = $${paramCount}`);
      values.push(data.category);
      paramCount++;
    }

    if (data.price !== undefined) {
      updates.push(`price = $${paramCount}`);
      values.push(data.price);
      paramCount++;
    }

    if (data.quantity !== undefined) {
      updates.push(`quantity = $${paramCount}`);
      values.push(data.quantity);
      paramCount++;
    }

    if (updates.length === 0) {
      return this.findById(id);
    }

    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const result = await pool.query(
      `UPDATE sweets SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );

    return result.rows[0] || null;
  }

  async delete(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM sweets WHERE id = $1 RETURNING id', [id]);
    return result.rows.length > 0;
  }

  async purchase(id: number, quantity: number): Promise<Sweet | null> {
    const sweet = await this.findById(id);

    if (!sweet) {
      throw new Error('Sweet not found');
    }

    if (sweet.quantity < quantity) {
      throw new Error('Insufficient quantity in stock');
    }

    const newQuantity = sweet.quantity - quantity;
    return this.update(id, { quantity: newQuantity });
  }

  async restock(id: number, quantity: number): Promise<Sweet | null> {
    const sweet = await this.findById(id);

    if (!sweet) {
      throw new Error('Sweet not found');
    }

    const newQuantity = sweet.quantity + quantity;
    return this.update(id, { quantity: newQuantity });
  }
}

