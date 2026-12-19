import { Injectable, NotFoundException } from '@nestjs/common';

export interface Community {
  id: string;
  name: string;
  description: string;
  type: string;
}

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) return this.communities;
    const term = search.toLowerCase();
    return this.communities.filter((c) =>
      c.name.toLowerCase().includes(term),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community ${id} not found`);
    }
    return community;
  }

  create(body: { name: string; description: string; type: string }): Community {
    const community: Community = { id: crypto.randomUUID(), ...body };
    this.communities.push(community);
    return community;
  }
}

