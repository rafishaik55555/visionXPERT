import axios, { AxiosInstance } from 'axios';
import { CreateTestCycleDto, TestCycleResponseDto } from '../dto/TestCycleDto';

export class TestCycleService {
  private readonly apiClient: AxiosInstance;

  constructor(private readonly baseUrl: string, private readonly authToken: string) {
    this.apiClient = axios.create({
      baseURL: this.baseUrl,
      headers: {
        Authorization: `Bearer ${this.authToken}`,
        'Content-Type': 'application/json',
      },
    });
  }

  async createTestCycle(dto: CreateTestCycleDto): Promise<TestCycleResponseDto> {
    const response = await this.apiClient.post<TestCycleResponseDto>('/testcycles', dto);
    return response.data;
  }

  async getTestCycleById(id: string): Promise<TestCycleResponseDto> {
    const response = await this.apiClient.get<TestCycleResponseDto>(`/testcycles/${id}`);
    return response.data;
  }

  async deleteTestCycle(id: string): Promise<void> {
    await this.apiClient.delete(`/testcycles/${id}`);
  }
}
