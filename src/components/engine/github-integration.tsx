"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  GitBranch,
  Github,
  Download,
  RefreshCw,
  Clock,
  CheckCircle2,
  AlertCircle,
  Lock,
  Unlock,
  Star,
  GitFork,
  Eye,
  BookOpen,
  PenSquare,
  Share,
  Search
} from "lucide-react";

interface Repository {
  id: string;
  name: string;
  fullName: string;
  description: string;
  url: string;
  stars: number;
  forks: number;
  watchers: number;
  isPrivate: boolean;
  defaultBranch: string;
  language: string;
  lastUpdated: Date;
  owner: {
    login: string;
    avatarUrl: string;
  };
}

interface GitHubIntegrationProps {
  onRepositoryCloned: (repoPath: string) => void;
}

export function GitHubIntegration({ onRepositoryCloned }: GitHubIntegrationProps) {
  const [repoUrl, setRepoUrl] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cloneProgress, setCloneProgress] = useState<number | null>(null);
  const [clonedRepo, setClonedRepo] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<Repository[]>([]);
  const [selectedRepo, setSelectedRepo] = useState<Repository | null>(null);
  const [activeTab, setActiveTab] = useState<'clone' | 'search'>('clone');

  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleCloneRepository = async () => {
    if (!repoUrl.trim()) {
      setError("Please enter a valid repository URL");
      return;
    }

    setIsLoading(true);
    setError(null);
    setCloneProgress(0);

    try {
      // Extract repo name from URL
      const urlParts = repoUrl.split('/');
      const repoName = urlParts[urlParts.length - 1].replace('.git', '');
      
      // Simulate cloning process
      await simulateCloning(repoName);
      
      setClonedRepo(`/project/${repoName}`);
      
      if (onRepositoryCloned) {
        onRepositoryCloned(`/project/${repoName}`);
      }
      
    } catch (err) {
      setError("Failed to clone repository. Please check the URL and try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
      setCloneProgress(null);
    }
  };

  const simulateCloning = async (repoName: string) => {
    for (let i = 0; i <= 100; i += 10) {
      setCloneProgress(i);
      await new Promise(resolve => setTimeout(resolve, 300));
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setError("Please enter a search query");
      return;
    }

    setIsLoading(true);
    setError(null);
    setSearchResults([]);

    try {
      // In a real app, this would call the GitHub API
      // For demo, we'll use mock data
      await simulateGitHubSearch();
    } catch (err) {
      setError("Failed to search GitHub repositories");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const simulateGitHubSearch = async () => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock search results
    const mockResults: Repository[] = [
      {
        id: "1",
        name: "react",
        fullName: "facebook/react",
        description: "A declarative, efficient, and flexible JavaScript library for building user interfaces.",
        url: "https://github.com/facebook/react",
        stars: 178435,
        forks: 36542,
        watchers: 6789,
        isPrivate: false,
        defaultBranch: "main",
        language: "JavaScript",
        lastUpdated: new Date(),
        owner: {
          login: "facebook",
          avatarUrl: "https://github.com/facebook.png"
        }
      },
      {
        id: "2",
        name: "next.js",
        fullName: "vercel/next.js",
        description: "The React Framework for the Web",
        url: "https://github.com/vercel/next.js",
        stars: 89756,
        forks: 19823,
        watchers: 3456,
        isPrivate: false,
        defaultBranch: "canary",
        language: "TypeScript",
        lastUpdated: new Date(),
        owner: {
          login: "vercel",
          avatarUrl: "https://github.com/vercel.png"
        }
      },
      {
        id: "3",
        name: "tailwindcss",
        fullName: "tailwindlabs/tailwindcss",
        description: "A utility-first CSS framework for rapid UI development.",
        url: "https://github.com/tailwindlabs/tailwindcss",
        stars: 62489,
        forks: 3254,
        watchers: 1234,
        isPrivate: false,
        defaultBranch: "master",
        language: "CSS",
        lastUpdated: new Date(),
        owner: {
          login: "tailwindlabs",
          avatarUrl: "https://github.com/tailwindlabs.png"
        }
      }
    ];
    
    // Filter results based on search query
    const filtered = mockResults.filter(repo => 
      repo.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      repo.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (repo.description && repo.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    
    setSearchResults(filtered);
  };

  const handleSelectRepo = (repo: Repository) => {
    setSelectedRepo(repo);
    setRepoUrl(repo.url);
    setActiveTab('clone');
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  return (
    <div className="h-full flex flex-col backdrop-blur-md bg-black/30 border border-white/10 rounded-md overflow-hidden">
      <div className="p-4 border-b border-white/10 bg-black/40">
        <div className="flex items-center mb-4">
          <Github className="h-5 w-5 mr-2 text-white" />
          <h2 className="text-lg font-medium text-white">GitHub Integration</h2>
        </div>
        
        <div className="flex border-b border-white/10">
          <button
            className={`px-4 py-2 text-sm font-medium ${activeTab === 'clone' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-white/70 hover:text-white'}`}
            onClick={() => setActiveTab('clone')}
          >
            <Download className="h-4 w-4 inline-block mr-1" />
            Clone Repository
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium ${activeTab === 'search' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-white/70 hover:text-white'}`}
            onClick={() => {
              setActiveTab('search');
              setTimeout(() => searchInputRef.current?.focus(), 0);
            }}
          >
            <Search className="h-4 w-4 inline-block mr-1" />
            Search GitHub
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto p-4">
        {activeTab === 'clone' ? (
          <div>
            <div className="mb-4">
              <label htmlFor="repo-url" className="block text-sm font-medium text-white/80 mb-1">
                Repository URL
              </label>
              <div className="flex gap-2">
                <Input
                  id="repo-url"
                  type="text"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/username/repository.git"
                  className="flex-1 bg-black/40 border-white/10 text-white focus-visible:ring-white/20"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleCloneRepository}
                  disabled={isLoading || !repoUrl.trim()}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Cloning...
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 mr-2" />
                      Clone
                    </>
                  )}
                </Button>
              </div>
              {error && (
                <div className="mt-2 text-red-400 text-sm flex items-center">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {error}
                </div>
              )}
            </div>
            
            {cloneProgress !== null && (
              <div className="mb-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-white/80">Cloning repository...</span>
                  <span className="text-sm text-white/80">{cloneProgress}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full" 
                    style={{ width: `${cloneProgress}%` }}
                  ></div>
                </div>
              </div>
            )}
            
            {clonedRepo && (
              <div className="mt-4 p-3 bg-green-900/20 border border-green-500/30 rounded-md text-green-400 flex items-start">
                <CheckCircle2 className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">Repository cloned successfully!</p>
                  <p className="text-sm mt-1">The repository has been cloned to: <span className="font-mono">{clonedRepo}</span></p>
                </div>
              </div>
            )}
            
            {selectedRepo && (
              <div className="mt-6 border border-white/10 rounded-md overflow-hidden">
                <div className="p-4 bg-black/40">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img 
                        src={selectedRepo.owner.avatarUrl} 
                        alt={selectedRepo.owner.login}
                        className="h-8 w-8 rounded-full mr-3" 
                      />
                      <div>
                        <h3 className="font-medium text-white">{selectedRepo.fullName}</h3>
                        <p className="text-sm text-white/70">{selectedRepo.description}</p>
                      </div>
                    </div>
                    {selectedRepo.isPrivate ? (
                      <Lock className="h-4 w-4 text-amber-400" />
                    ) : (
                      <Unlock className="h-4 w-4 text-green-400" />
                    )}
                  </div>
                </div>
                
                <div className="p-4 border-t border-white/10 text-sm">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-2" />
                      <span className="text-white/80">{formatNumber(selectedRepo.stars)} stars</span>
                    </div>
                    <div className="flex items-center">
                      <GitFork className="h-4 w-4 text-blue-400 mr-2" />
                      <span className="text-white/80">{formatNumber(selectedRepo.forks)} forks</span>
                    </div>
                    <div className="flex items-center">
                      <Eye className="h-4 w-4 text-purple-400 mr-2" />
                      <span className="text-white/80">{formatNumber(selectedRepo.watchers)} watchers</span>
                    </div>
                    <div className="flex items-center">
                      <GitBranch className="h-4 w-4 text-green-400 mr-2" />
                      <span className="text-white/80">{selectedRepo.defaultBranch}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex items-center text-white/60">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>Last updated: {selectedRepo.lastUpdated.toLocaleDateString()}</span>
                  </div>
                  
                  <div className="mt-4 flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-white/5 border-white/20 hover:bg-white/10 text-white"
                      onClick={() => window.open(selectedRepo.url, '_blank')}
                    >
                      <BookOpen className="h-3.5 w-3.5 mr-1" />
                      View on GitHub
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-white/5 border-white/20 hover:bg-white/10 text-white"
                      onClick={() => window.open(`${selectedRepo.url}/issues`, '_blank')}
                    >
                      <PenSquare className="h-3.5 w-3.5 mr-1" />
                      Issues
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="bg-white/5 border-white/20 hover:bg-white/10 text-white"
                      onClick={() => {
                        navigator.clipboard.writeText(selectedRepo.url);
                      }}
                    >
                      <Share className="h-3.5 w-3.5 mr-1" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-4">
              <div className="flex gap-2">
                <Input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search repositories..."
                  className="flex-1 bg-black/40 border-white/10 text-white focus-visible:ring-white/20"
                  disabled={isLoading}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch();
                    }
                  }}
                />
                <Button
                  onClick={handleSearch}
                  disabled={isLoading || !searchQuery.trim()}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {isLoading ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
            
            {error && (
              <div className="mb-4 text-red-400 text-sm flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                {error}
              </div>
            )}
            
            {searchResults.length > 0 ? (
              <div className="space-y-4">
                {searchResults.map(repo => (
                  <div 
                    key={repo.id} 
                    className="border border-white/10 rounded-md overflow-hidden hover:border-blue-500/50 transition-colors cursor-pointer"
                    onClick={() => handleSelectRepo(repo)}
                  >
                    <div className="p-3 bg-black/40">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <img 
                            src={repo.owner.avatarUrl} 
                            alt={repo.owner.login}
                            className="h-6 w-6 rounded-full mr-2" 
                          />
                          <h3 className="font-medium text-white">{repo.fullName}</h3>
                        </div>
                        {repo.isPrivate ? (
                          <Lock className="h-3.5 w-3.5 text-amber-400" />
                        ) : (
                          <Unlock className="h-3.5 w-3.5 text-green-400" />
                        )}
                      </div>
                    </div>
                    
                    <div className="px-3 py-2 border-t border-white/10">
                      <p className="text-sm text-white/80">{repo.description}</p>
                      
                      <div className="mt-2 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center">
                            <Star className="h-3.5 w-3.5 text-yellow-400 mr-1" />
                            <span className="text-white/70">{formatNumber(repo.stars)}</span>
                          </div>
                          <div className="flex items-center">
                            <GitFork className="h-3.5 w-3.5 text-blue-400 mr-1" />
                            <span className="text-white/70">{formatNumber(repo.forks)}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="w-2 h-2 rounded-full bg-yellow-500 mr-1"></span>
                            <span className="text-white/70">{repo.language}</span>
                          </div>
                        </div>
                        
                        <div className="text-white/60">
                          Updated {repo.lastUpdated.toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              !isLoading && (
                <div className="text-center py-8 text-white/60">
                  {searchQuery ? 'No repositories found matching your search.' : 'Search for repositories on GitHub.'}
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
} 