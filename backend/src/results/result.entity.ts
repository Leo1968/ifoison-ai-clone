import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Generation } from '../generations/generation.entity';

@Entity('results')
export class Result {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'generation_id' })
  generationId: string;

  @ManyToOne(() => Generation)
  @JoinColumn({ name: 'generation_id' })
  generation: Generation;

  @Column({ name: 'content_type' })
  contentType: string;

  @Column('text', { nullable: true })
  content: string;

  @Column({ name: 'file_url', nullable: true })
  fileUrl: string;

  @Column('jsonb', { default: {} })
  metadata: Record<string, any>;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
