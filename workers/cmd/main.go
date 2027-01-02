package main

import (
	"context"
	"flag"
	"fmt"
	"log"
	"os"

	"github.com/moby/moby/api/pkg/stdcopy"
	"github.com/moby/moby/api/types/container"
	"github.com/moby/moby/client"
)

func main() {
	repoUrl := flag.String("repo", "", "Git repository URL")
	extensionDir := flag.String("dir", ".", "Extension root directory")
	buildCommand := flag.String("build-cmd", "npm install && npm run build", "Build command")
	buildDir := flag.String("build-dir", "dist", "Output build directory")
	containerImage := flag.String("container", "localhost/ows-runner:latest", "Open Web Store runner")

	flag.Parse()

	ctx := context.Background()
	cli, err := client.New(client.FromEnv, client.WithAPIVersionNegotiation())
	if err != nil {
		panic(err)
	}
	defer cli.Close()

	log.Println("successfully created client")

	// reader, err := cli.ImagePull(ctx, *containerImage, client.ImagePullOptions{})
	// if err != nil {
	// 	panic(err)
	// }
	// defer reader.Close()

	// io.Copy(os.Stdout, reader)

	command := fmt.Sprintf("git clone %s repo && cd repo && cd %s && %s && npx crx3 %s -o .out/extension.crx -p .out/private-key.pem", *repoUrl, *extensionDir, *buildCommand, *buildDir)
	log.Printf("command: %s", command)

	resp, err := cli.ContainerCreate(ctx, client.ContainerCreateOptions{
		Image: *containerImage,
		Name:  "ows-runner",
		Config: &container.Config{
			Cmd: []string{"/bin/sh", "-c", command},
			Tty: false,
		},
		HostConfig: &container.HostConfig{},
	})
	if err != nil {
		panic(err)
	}

	if _, err := cli.ContainerStart(ctx, resp.ID, client.ContainerStartOptions{}); err != nil {
		panic(err)
	}

	waitRes := cli.ContainerWait(ctx, resp.ID, client.ContainerWaitOptions{
		Condition: container.WaitConditionNotRunning,
	})
	select {
	case err := <-waitRes.Error:
		if err != nil {
			panic(err)
		}
	case <-waitRes.Result:
	}

	out, err := cli.ContainerLogs(ctx, resp.ID, client.ContainerLogsOptions{ShowStdout: true})
	if err != nil {
		panic(err)
	}

	stdcopy.StdCopy(os.Stdout, os.Stderr, out)

	if _, err := cli.ContainerRemove(ctx, resp.ID, client.ContainerRemoveOptions{
		Force:         true,
		RemoveVolumes: true,
	}); err != nil {
		panic(err)
	}
}
