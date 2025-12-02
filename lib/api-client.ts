/**
 * API Client for Backend Communication
 * Handles all requests to the Node.js/Express backend
 * Automatically includes JWT token from NextAuth session
 */

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

interface ApiError {
  message: string;
  status: number;
}

class ApiClient {
  /**
   * Get JWT token from localStorage (client-side) or session (server-side)
   */
  private getToken(): string | null {
    if (typeof window !== 'undefined') {
      // Client-side: Try localStorage first (fallback for direct backend auth)
      const token = localStorage.getItem('token');
      if (token) return token;
      
      // Try to get from session storage
      const sessionToken = sessionStorage.getItem('token');
      if (sessionToken) return sessionToken;
    }
    
    return null;
  }

  /**
   * Build headers with authentication
   */
  private buildHeaders(includeAuth: boolean, isFormData: boolean): HeadersInit {
    const headers: HeadersInit = {};
    
    if (includeAuth) {
      const token = this.getToken();
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }
    
    // Don't set Content-Type for FormData (browser sets it with boundary)
    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    }
    
    return headers;
  }

  /**
   * Handle API response
   */
  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error: ApiError = {
        message: `HTTP Error: ${response.status}`,
        status: response.status,
      };
      
      try {
        const errorData = await response.json();
        error.message = errorData.message || error.message;
      } catch {
        // If response is not JSON, use default message
      }
      
      throw error;
    }
    
    return response.json();
  }

  /**
   * GET request
   */
  async get<T = any>(endpoint: string, requiresAuth = true): Promise<T> {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'GET',
        headers: this.buildHeaders(requiresAuth, false),
        cache: 'no-store', // Disable caching for dynamic data
      });
      
      return this.handleResponse<T>(response);
    } catch (error) {
      console.error(`GET ${endpoint} failed:`, error);
      throw error;
    }
  }

  /**
   * POST request
   */
  async post<T = any>(
    endpoint: string,
    data?: any,
    requiresAuth = true
  ): Promise<T> {
    try {
      const isFormData = data instanceof FormData;
      
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: this.buildHeaders(requiresAuth, isFormData),
        body: isFormData ? data : JSON.stringify(data),
      });
      
      return this.handleResponse<T>(response);
    } catch (error) {
      console.error(`POST ${endpoint} failed:`, error);
      throw error;
    }
  }

  /**
   * PATCH request
   */
  async patch<T = any>(
    endpoint: string,
    data?: any,
    requiresAuth = true
  ): Promise<T> {
    try {
      const isFormData = data instanceof FormData;
      
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'PATCH',
        headers: this.buildHeaders(requiresAuth, isFormData),
        body: isFormData ? data : JSON.stringify(data),
      });
      
      return this.handleResponse<T>(response);
    } catch (error) {
      console.error(`PATCH ${endpoint} failed:`, error);
      throw error;
    }
  }

  /**
   * PUT request
   */
  async put<T = any>(
    endpoint: string,
    data?: any,
    requiresAuth = true
  ): Promise<T> {
    try {
      const isFormData = data instanceof FormData;
      
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'PUT',
        headers: this.buildHeaders(requiresAuth, isFormData),
        body: isFormData ? data : JSON.stringify(data),
      });
      
      return this.handleResponse<T>(response);
    } catch (error) {
      console.error(`PUT ${endpoint} failed:`, error);
      throw error;
    }
  }

  /**
   * DELETE request
   */
  async delete<T = any>(endpoint: string, requiresAuth = true): Promise<T> {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'DELETE',
        headers: this.buildHeaders(requiresAuth, false),
      });
      
      return this.handleResponse<T>(response);
    } catch (error) {
      console.error(`DELETE ${endpoint} failed:`, error);
      throw error;
    }
  }

  /**
   * Upload file with progress tracking
   */
  async uploadWithProgress(
    endpoint: string,
    formData: FormData,
    onProgress?: (progress: number) => void
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      
      // Track upload progress
      if (onProgress) {
        xhr.upload.addEventListener('progress', (e) => {
          if (e.lengthComputable) {
            const progress = (e.loaded / e.total) * 100;
            onProgress(progress);
          }
        });
      }
      
      xhr.addEventListener('load', () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(JSON.parse(xhr.responseText));
        } else {
          reject(new Error(`Upload failed: ${xhr.status}`));
        }
      });
      
      xhr.addEventListener('error', () => {
        reject(new Error('Upload failed'));
      });
      
      xhr.open('POST', `${API_URL}${endpoint}`);
      
      const token = this.getToken();
      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      }
      
      xhr.send(formData);
    });
  }
}

// Export singleton instance
export const apiClient = new ApiClient();

// Export types
export type { ApiError };
